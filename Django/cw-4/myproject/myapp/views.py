# pyright: reportMissingImports=false
# pyright: reportMissingModuleSource=false
from django.shortcuts import render
from .forms import UsernameForm


def form_view(request):
    form = UsernameForm()
    return render(request, 'form_page.html', {'form': form})


def result_view(request):
    username = request.GET.get('username', '')
    context = {
        'username': username,
        'full_data': request.GET.dict(),
    }
    return render(request, 'result_page.html', context)