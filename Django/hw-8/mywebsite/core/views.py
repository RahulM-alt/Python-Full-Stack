from django.shortcuts import render

def home(request):
    return render(request, 'home.html')  # Removed 'core/'

def about(request):
    return render(request, 'about.html') # Removed 'core/'

def contact(request):
    return render(request, 'contact.html') # Removed 'core/'
