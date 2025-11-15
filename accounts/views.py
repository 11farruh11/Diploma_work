from django.shortcuts import render, redirect
from django.contrib.auth import authenticate, login, logout
from django.contrib.auth.decorators import login_required
from django.contrib.auth.views import PasswordChangeView, PasswordChangeDoneView
from django.contrib import messages
from django.urls import reverse_lazy
from .forms import RegisterForm, UserProfileForm
from .models import UserProfile

def register(request):
    """Регистрация пользователя"""
    if request.user.is_authenticated:
        return redirect('home')
    
    if request.method == 'POST':
        form = RegisterForm(request.POST)
        if form.is_valid():
            user = form.save()
            messages.success(request, 'Регистрация успешна! Войдите в аккаунт')
            return redirect('login')
    else:
        form = RegisterForm()
    
    return render(request, 'accounts/register.html', {'form': form})

def login_view(request):
    """Вход в систему"""
    if request.user.is_authenticated:
        return redirect('home')
    
    if request.method == 'POST':
        email = request.POST.get('email')
        password = request.POST.get('password')
        remember_me = request.POST.get('remember_me')
        
        try:
            user_obj = authenticate(request, username=email, password=password)
            if user_obj is not None:
                login(request, user_obj)
                if not remember_me:
                    request.session.set_expiry(0)
                messages.success(request, f'Добро пожаловать, {user_obj.first_name}!')
                return redirect('home')
            else:
                messages.error(request, 'Неправильный email или пароль')
        except Exception as e:
            messages.error(request, 'Ошибка при входе')
    
    return render(request, 'accounts/login.html')

def logout_view(request):
    """Выход из системы"""
    logout(request)
    messages.info(request, 'Вы вышли из аккаунта')
    return redirect('home')

@login_required
def profile(request):
    """Профиль пользователя"""
    profile, _ = UserProfile.objects.get_or_create(user=request.user)
    
    if request.method == 'POST':
        form = UserProfileForm(request.POST, instance=profile)
        if form.is_valid():
            form.save()
            messages.success(request, 'Профиль обновлен')
            return redirect('profile')
    else:
        form = UserProfileForm(instance=profile)
    
    context = {
        'form': form,
        'profile': profile,
    }
    return render(request, 'accounts/profile.html', context)

class PasswordChangeView(PasswordChangeView):
    """Смена пароля"""
    template_name = 'accounts/password_change.html'
    success_url = reverse_lazy('password_change_done')

class PasswordChangeDoneView(PasswordChangeDoneView):
    """Пароль успешно изменен"""
    template_name = 'accounts/password_change_done.html'
