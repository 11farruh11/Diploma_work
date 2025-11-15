from .models import Category

def categories_processor(request):
    """Контекстный процессор для категорий"""
    return {
        'all_categories': Category.objects.all()
    }
