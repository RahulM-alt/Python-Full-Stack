from django.contrib import messages
from django.contrib.auth import login
from django.contrib.auth.decorators import login_required
from django.shortcuts import get_object_or_404, redirect, render
from .forms import ManagerSignUpForm, MedicineForm
from .models import Medicine


def signup(request):
    form = ManagerSignUpForm(request.POST or None)

    if form.is_valid():
        user = form.save()
        login(request, user)
        return redirect("dashboard")

    return render(request, "store/signup.html", {"form": form})


@login_required
def dashboard(request):
    medicines = Medicine.objects.filter(user=request.user)
    form = MedicineForm(request.POST or None)

    if form.is_valid():
        medicine = form.save(commit=False)
        medicine.user = request.user
        medicine.save()
        return redirect("dashboard")

    return render(request, "store/dashboard.html", {
        "form": form,
        "medicines": medicines
    })


@login_required
def edit_medicine(request, pk):
    medicine = get_object_or_404(Medicine, pk=pk, user=request.user)
    form = MedicineForm(request.POST or None, instance=medicine)

    if form.is_valid():
        form.save()
        return redirect("dashboard")

    return render(request, "store/edit_medicine.html", {"form": form})


@login_required
def delete_medicine(request, pk):
    medicine = get_object_or_404(Medicine, pk=pk, user=request.user)

    if request.method == "POST":
        medicine.delete()

    return redirect("dashboard")