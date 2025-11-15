from django import forms
from .models import Review

class ReviewForm(forms.ModelForm):
    """Форма для оставления отзыва"""
    rating = forms.ChoiceField(
        choices=[(i, i) for i in range(1, 6)],
        widget=forms.RadioSelect,
        label='Рейтинг'
    )
    text = forms.CharField(
        widget=forms.Textarea(attrs={
            'rows': 4,
            'placeholder': 'Напишите ваш отзыв...',
        }),
        label='Отзыв',
        min_length=10,
    )

    class Meta:
        model = Review
        fields = ['rating', 'text']
