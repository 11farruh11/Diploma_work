from django.http import JsonResponse
from django.views.decorators.http import require_http_methods
from django.contrib.auth.decorators import login_required
from django.shortcuts import get_object_or_404
from django.db.models import Q
import json
from .models import Category, Product, Review, CartItem, Favorite

# Products API

@require_http_methods(["GET"])
def api_products_list(request):
    """Получить список всех товаров"""
    products = Product.objects.filter(is_active=True).values(
        'id', 'name', 'price', 'description', 'image', 'stock', 'created_at'
    )
    
    # Добавляем рейтинги
    products_data = []
    for p in products:
        product_obj = Product.objects.get(id=p['id'])
        p['rating'] = product_obj.average_rating()
        p['reviews_count'] = product_obj.reviews_count()
        p['category'] = product_obj.category.name
        products_data.append(p)
    
    return JsonResponse({
        'products': list(products_data),
        'count': len(products_data)
    })

@require_http_methods(["GET"])
def api_product_detail(request, product_id):
    """Получить детали товара"""
    product = get_object_or_404(Product, id=product_id, is_active=True)
    
    return JsonResponse({
        'id': product.id,
        'name': product.name,
        'price': str(product.price),
        'description': product.description,
        'image': product.image.url if product.image else None,
        'stock': product.stock,
        'category': product.category.name,
        'rating': product.average_rating(),
        'reviews_count': product.reviews_count(),
        'created_at': product.created_at.isoformat(),
    })

# Categories API

@require_http_methods(["GET"])
def api_categories_list(request):
    """Получить все категории"""
    categories = Category.objects.values('id', 'name', 'description', 'slug')
    
    return JsonResponse({
        'categories': list(categories),
        'count': len(list(categories))
    })

# Reviews API

@require_http_methods(["GET"])
def api_product_reviews(request, product_id):
    """Получить отзывы к товару"""
    product = get_object_or_404(Product, id=product_id)
    reviews = product.reviews.filter(is_published=True).values(
        'id', 'rating', 'text', 'created_at', 'user__username'
    )
    
    reviews_data = []
    for r in reviews:
        reviews_data.append({
            'id': r['id'],
            'rating': r['rating'],
            'text': r['text'],
            'user': r['user__username'],
            'created_at': r['created_at'].isoformat(),
        })
    
    return JsonResponse({
        'reviews': reviews_data,
        'count': len(reviews_data),
        'average_rating': product.average_rating(),
    })

@login_required
@require_http_methods(["POST"])
def api_add_review(request, product_id):
    """Добавить отзыв"""
    product = get_object_or_404(Product, id=product_id)
    
    try:
        data = json.loads(request.body)
        rating = data.get('rating')
        text = data.get('text')
        
        if not rating or not text:
            return JsonResponse({'error': 'Rating and text are required'}, status=400)
        
        if len(text) < 10:
            return JsonResponse({'error': 'Review must be at least 10 characters'}, status=400)
        
        review, created = Review.objects.update_or_create(
            product=product,
            user=request.user,
            defaults={'rating': rating, 'text': text, 'is_published': False}
        )
        
        return JsonResponse({
            'message': 'Review submitted successfully',
            'review_id': review.id,
            'created': created
        })
    except Exception as e:
        return JsonResponse({'error': str(e)}, status=500)

# Cart API

@login_required
@require_http_methods(["GET"])
def api_cart_list(request):
    """Получить корзину"""
    cart_items = request.user.cart_items.select_related('product').values(
        'id', 'quantity', 'product__id', 'product__name', 'product__price', 'product__image'
    )
    
    items_data = []
    total_price = 0
    
    for item in cart_items:
        item_total = float(item['product__price']) * item['quantity']
        total_price += item_total
        
        items_data.append({
            'id': item['id'],
            'product': {
                'id': item['product__id'],
                'name': item['product__name'],
                'price': str(item['product__price']),
                'image': item['product__image'],
            },
            'quantity': item['quantity'],
            'total_price': str(item_total),
        })
    
    return JsonResponse({
        'items': items_data,
        'count': len(items_data),
        'total_price': str(total_price),
    })

@login_required
@require_http_methods(["POST"])
def api_add_to_cart(request):
    """Добавить товар в корзину"""
    try:
        data = json.loads(request.body)
        product_id = data.get('product_id')
        quantity = int(data.get('quantity', 1))
        
        product = get_object_or_404(Product, id=product_id)
        
        if quantity > product.stock:
            return JsonResponse({'error': 'Not enough stock'}, status=400)
        
        cart_item, created = CartItem.objects.get_or_create(
            user=request.user,
            product=product,
            defaults={'quantity': quantity}
        )
        
        if not created:
            cart_item.quantity += quantity
            cart_item.save()
        
        return JsonResponse({
            'message': 'Product added to cart',
            'item_id': cart_item.id,
            'created': created
        })
    except Exception as e:
        return JsonResponse({'error': str(e)}, status=500)

@login_required
@require_http_methods(["POST"])
def api_update_cart_item(request, item_id):
    """Обновить количество товара в корзине"""
    try:
        cart_item = get_object_or_404(CartItem, id=item_id, user=request.user)
        data = json.loads(request.body)
        quantity = int(data.get('quantity', 1))
        
        if quantity <= 0:
            cart_item.delete()
            return JsonResponse({'message': 'Item removed from cart'})
        
        if quantity > cart_item.product.stock:
            return JsonResponse({'error': 'Not enough stock'}, status=400)
        
        cart_item.quantity = quantity
        cart_item.save()
        
        return JsonResponse({
            'message': 'Cart item updated',
            'new_quantity': cart_item.quantity,
            'total_price': str(cart_item.total_price()),
        })
    except Exception as e:
        return JsonResponse({'error': str(e)}, status=500)

@login_required
@require_http_methods(["POST"])
def api_remove_from_cart(request, item_id):
    """Удалить товар из корзины"""
    try:
        cart_item = get_object_or_404(CartItem, id=item_id, user=request.user)
        product_name = cart_item.product.name
        cart_item.delete()
        
        return JsonResponse({'message': f'{product_name} removed from cart'})
    except Exception as e:
        return JsonResponse({'error': str(e)}, status=500)

# Favorites API

@login_required
@require_http_methods(["GET"])
def api_favorites_list(request):
    """Получить список избранного"""
    favorites = request.user.favorites.select_related('product').values(
        'product__id', 'product__name', 'product__price', 'product__description',
        'product__image', 'product__stock'
    )
    
    favorites_data = []
    
    for fav in favorites:
        product_obj = Product.objects.get(id=fav['product__id'])
        favorites_data.append({
            'id': fav['product__id'],
            'name': fav['product__name'],
            'price': str(fav['product__price']),
            'description': fav['product__description'],
            'image': fav['product__image'],
            'stock': fav['product__stock'],
            'rating': product_obj.average_rating(),
            'reviews_count': product_obj.reviews_count(),
        })
    
    return JsonResponse({
        'favorites': favorites_data,
        'count': len(favorites_data),
    })

@login_required
@require_http_methods(["POST"])
def api_add_to_favorites(request):
    """Добавить товар в избранное"""
    try:
        data = json.loads(request.body)
        product_id = data.get('product_id')
        
        product = get_object_or_404(Product, id=product_id)
        favorite, created = Favorite.objects.get_or_create(
            user=request.user,
            product=product
        )
        
        return JsonResponse({
            'message': 'Added to favorites' if created else 'Already in favorites',
            'added': created,
        })
    except Exception as e:
        return JsonResponse({'error': str(e)}, status=500)

@login_required
@require_http_methods(["POST"])
def api_remove_from_favorites(request):
    """Удалить товар из избранного"""
    try:
        data = json.loads(request.body)
        product_id = data.get('product_id')
        
        favorite = get_object_or_404(Favorite, user=request.user, product_id=product_id)
        favorite.delete()
        
        return JsonResponse({'message': 'Removed from favorites'})
    except Exception as e:
        return JsonResponse({'error': str(e)}, status=500)

# Search API

@require_http_methods(["GET"])
def api_search_products(request):
    """Поиск товаров"""
    query = request.GET.get('q', '')
    
    if not query or len(query) < 2:
        return JsonResponse({'products': [], 'count': 0})
    
    products = Product.objects.filter(
        Q(name__icontains=query) | Q(description__icontains=query),
        is_active=True
    ).values('id', 'name', 'price', 'description', 'image', 'stock', 'created_at')
    
    products_data = []
    for p in products:
        product_obj = Product.objects.get(id=p['id'])
        p['rating'] = product_obj.average_rating()
        p['reviews_count'] = product_obj.reviews_count()
        p['category'] = product_obj.category.name
        products_data.append(p)
    
    return JsonResponse({
        'products': list(products_data),
        'count': len(products_data),
        'query': query,
    })
