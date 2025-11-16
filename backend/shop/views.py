from django.shortcuts import render, redirect, get_object_or_404
from django.contrib.auth.decorators import login_required
from django.contrib import messages
from django.db.models import Q
from django.views.decorators.http import require_http_methods
from django.http import JsonResponse
from .models import Category, Product, Review, CartItem, Favorite
from .forms import ReviewForm

def home(request):
    """Главная страница"""
    categories = Category.objects.all()
    featured_products = Product.objects.filter(is_active=True)[:8]
    context = {
        'categories': categories,
        'featured_products': featured_products,
    }
    return render(request, 'shop/home.html', context)

def category_list(request):
    """Список всех категорий"""
    categories = Category.objects.all()
    return render(request, 'shop/categories.html', {'categories': categories})

def category_detail(request, slug):
    """Товары в категории"""
    category = get_object_or_404(Category, slug=slug)
    products = category.products.filter(is_active=True)
    
    # Фильтрация
    price_min = request.GET.get('price_min')
    price_max = request.GET.get('price_max')
    
    if price_min:
        products = products.filter(price__gte=price_min)
    if price_max:
        products = products.filter(price__lte=price_max)
    
    # Сортировка
    sort = request.GET.get('sort', '-created_at')
    if sort in ['price', '-price', 'name', '-created_at']:
        products = products.order_by(sort)
    
    context = {
        'category': category,
        'products': products,
        'current_sort': sort,
    }
    return render(request, 'shop/category_detail.html', context)

def product_detail(request, pk):
    """Детали товара"""
    product = get_object_or_404(Product, pk=pk, is_active=True)
    reviews = product.reviews.filter(is_published=True)
    user_review = None
    
    if request.user.is_authenticated:
        user_review = product.reviews.filter(user=request.user).first()
    
    if request.method == 'POST' and request.user.is_authenticated:
        form = ReviewForm(request.POST)
        if form.is_valid():
            if user_review:
                user_review.rating = form.cleaned_data['rating']
                user_review.text = form.cleaned_data['text']
                user_review.save()
                messages.success(request, 'Отзыв обновлен')
            else:
                review = form.save(commit=False)
                review.product = product
                review.user = request.user
                review.save()
                messages.success(request, 'Отзыв добавлен, ожидает модерации')
            return redirect('product_detail', pk=product.pk)
    else:
        form = ReviewForm()
        if user_review:
            form = ReviewForm(initial={'rating': user_review.rating, 'text': user_review.text})
    
    is_favorite = False
    if request.user.is_authenticated:
        is_favorite = Favorite.objects.filter(user=request.user, product=product).exists()
    
    context = {
        'product': product,
        'reviews': reviews,
        'form': form,
        'user_review': user_review,
        'is_favorite': is_favorite,
    }
    return render(request, 'shop/product_detail.html', context)

def search(request):
    """Поиск товаров"""
    query = request.GET.get('q', '')
    products = []
    
    if query:
        products = Product.objects.filter(
            Q(name__icontains=query) | Q(description__icontains=query),
            is_active=True
        )
    
    context = {
        'query': query,
        'products': products,
    }
    return render(request, 'shop/search.html', context)

@login_required
def cart(request):
    """Корзина"""
    cart_items = request.user.cart_items.select_related('product')
    total_price = sum(item.total_price() for item in cart_items)
    
    context = {
        'cart_items': cart_items,
        'total_price': total_price,
    }
    return render(request, 'shop/cart.html', context)

@login_required
@require_http_methods(["POST"])
def add_to_cart(request, pk):
    """Добавить товар в корзину"""
    product = get_object_or_404(Product, pk=pk)
    quantity = int(request.POST.get('quantity', 1))
    
    cart_item, created = CartItem.objects.get_or_create(
        user=request.user,
        product=product,
        defaults={'quantity': quantity}
    )
    
    if not created:
        cart_item.quantity += quantity
        cart_item.save()
    
    messages.success(request, f'{product.name} добавлен в корзину')
    return redirect('product_detail', pk=pk)

@login_required
@require_http_methods(["POST"])
def update_cart(request, item_id):
    """Обновить количество товара в корзине"""
    cart_item = get_object_or_404(CartItem, id=item_id, user=request.user)
    quantity = int(request.POST.get('quantity', 1))
    
    if quantity > 0:
        cart_item.quantity = quantity
        cart_item.save()
        messages.success(request, 'Корзина обновлена')
    
    return redirect('cart')

@login_required
@require_http_methods(["POST"])
def remove_from_cart(request, item_id):
    """Удалить товар из корзины"""
    cart_item = get_object_or_404(CartItem, id=item_id, user=request.user)
    product_name = cart_item.product.name
    cart_item.delete()
    messages.success(request, f'{product_name} удален из корзины')
    return redirect('cart')

@login_required
@login_required
def favorites(request):
    """Список избранного"""
    favorite_items = request.user.favorites.select_related('product')
    context = {
        'favorite_items': favorite_items,
    }
    return render(request, 'shop/favorites.html', context)

@login_required
@require_http_methods(["POST"])
def toggle_favorite(request, pk):
    """Добавить/удалить из избранного"""
    product = get_object_or_404(Product, pk=pk)
    favorite, created = Favorite.objects.get_or_create(
        user=request.user,
        product=product
    )
    
    if not created:
        favorite.delete()
        messages.info(request, f'{product.name} удален из избранного')
    else:
        messages.success(request, f'{product.name} добавлен в избранное')
    
    return redirect('product_detail', pk=pk)

@login_required
@require_http_methods(["POST"])
def remove_favorite(request, item_id):
    """Удалить из избранного"""
    favorite = get_object_or_404(Favorite, id=item_id, user=request.user)
    favorite.delete()
    messages.success(request, 'Удалено из избранного')
    return redirect('favorites')
