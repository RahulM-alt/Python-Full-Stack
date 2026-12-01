from django.shortcuts import render  # type: ignore

# Create your views here.

def Emp(request):
  employee = [
             {'name': 'ajay', 'jobtitle': 'manager', 'salary': 100000},
             {'name': 'gokul', 'jobtitle': 'CEO', 'salary': '500000'},
             {'name': 'vinu', 'jobtitle': 'branchhead', 'salary': '200000'}
             ]
  context = {'employee': employee}
  return render(request, 'index.html', context)
  