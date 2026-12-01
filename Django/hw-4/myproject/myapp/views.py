from django.shortcuts import render
from .forms import UserColorForm

def user_input_view(request):
    if request.method == 'POST':
        form = UserColorForm(request.POST)
        if form.is_valid():
            name = form.cleaned_data['name']
            color = form.cleaned_data['color']
            
            context = {
                'name': name,
                'color': color,
                'full_data': request.POST.dict(),
            }
            # Change 'myapp/result.html' to 'result.html'
            return render(request, 'result.html', context)
    else:
        form = UserColorForm()
    
    # Change 'myapp/form.html' to 'form.html'
    return render(request, 'form.html', {'form': form})