from django.shortcuts import render, redirect
from django.contrib.auth import login, logout, authenticate
from django.contrib.auth.forms import UserCreationForm, AuthenticationForm
from django.contrib.auth.decorators import login_required

def signup_view(request):
    if request.user.is_authenticated:
        return redirect('welcome')
    
    if request.method == 'POST':
        form = UserCreationForm(request.POST)
        if form.is_valid():
            user = form.save()
            login(request, user)
            return redirect('welcome')
    else:
        form = UserCreationForm()
    
    return render(request, 'members/signup.html', {'form': form})

def login_view(request):
    if request.user.is_authenticated:
        return redirect('welcome')

    if request.method == 'POST':
        form = AuthenticationForm(request, data=request.POST)
        if form.is_valid():
            user = form.get_user()
            login(request, user)
            return redirect('welcome')
    else:
        form = AuthenticationForm()

    return render(request, 'members/login.html', {'form': form})

def logout_view(request):
    logout(request)
    return redirect('login')

@login_required
def welcome_view(request):
    # Retrieve the visit count from session, defaulting to 0
    visits = request.session.get('visit_count', 0)
    visits += 1
    request.session['visit_count'] = visits

    return render(request, 'members/welcome.html', {'visits': visits})