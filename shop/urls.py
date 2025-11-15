from django.urls import path
from . import views, api_views

urlpatterns = [
    path('', views.home, name='home'),
    path('categories/', views.category_list, name='categories'),
    path('category/<slug:slug>/', views.category_detail, name='category_detail'),
    path('product/<int:pk>/', views.product_detail, name='product_detail'),
    path('search/', views.search, name='search'),
    path('cart/', views.cart, name='cart'),
    path('cart/add/<int:pk>/', views.add_to_cart, name='add_to_cart'),
    path('cart/update/<int:item_id>/', views.update_cart, name='update_cart'),
    path('cart/remove/<int:item_id>/', views.remove_from_cart, name='remove_from_cart'),
    path('favorites/', views.favorites, name='favorites'),
    path('favorites/toggle/<int:pk>/', views.toggle_favorite, name='toggle_favorite'),
    path('favorites/remove/<int:item_id>/', views.remove_favorite, name='remove_favorite'),
    
    # API endpoints
    path('api/products/', api_views.api_products_list, name='api_products'),
    path('api/products/<int:product_id>/', api_views.api_product_detail, name='api_product_detail'),
    path('api/products/<int:product_id>/reviews/', api_views.api_product_reviews, name='api_product_reviews'),
    path('api/products/<int:product_id>/reviews/add/', api_views.api_add_review, name='api_add_review'),
    
    path('api/categories/', api_views.api_categories_list, name='api_categories'),
    
    path('api/cart/', api_views.api_cart_list, name='api_cart'),
    path('api/cart/add/', api_views.api_add_to_cart, name='api_add_to_cart'),
    path('api/cart/update/<int:item_id>/', api_views.api_update_cart_item, name='api_update_cart_item'),
    path('api/cart/remove/<int:item_id>/', api_views.api_remove_from_cart, name='api_remove_from_cart'),
    
    path('api/favorites/', api_views.api_favorites_list, name='api_favorites'),
    path('api/favorites/add/', api_views.api_add_to_favorites, name='api_add_to_favorites'),
    path('api/favorites/remove/', api_views.api_remove_from_favorites, name='api_remove_favorites'),
    
    path('api/search/', api_views.api_search_products, name='api_search'),
]
