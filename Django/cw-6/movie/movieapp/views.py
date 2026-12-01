from django.shortcuts import render  # type: ignore
from .forms import LoginForm
from .models import Customer
def greeting(request):
    if request.method == 'POST':
        form = LoginForm(request.POST)
        if form.is_valid():
            cust = Customer()
            cust.movie = form.cleaned_data['movie']
            cust.year = form.cleaned_data['year']
            cust.save()
            return render(request,'form-data.html',{
                 'message': 'Data saved to db'
            })
    else:
        form = LoginForm()
    return render(request,'index.html',{'form':form})