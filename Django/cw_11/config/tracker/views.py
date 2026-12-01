from django.contrib.auth import login, logout
from django.contrib.auth.decorators import login_required
from django.contrib.auth.forms import AuthenticationForm, UserCreationForm
from django.db.models import F
from django.shortcuts import redirect, render

from .models import VisitCount


def signup_view(request):
    if request.user.is_authenticated:
        return redirect("visit_counter")

    if request.method == "POST":
        form = UserCreationForm(request.POST)
        if form.is_valid():
            user = form.save()
            VisitCount.objects.create(user=user, count=0)
            login(request, user)
            return redirect("visit_counter")
    else:
        form = UserCreationForm()

    return render(request, "tracker/signup.html", {"form": form})


def login_view(request):
    if request.user.is_authenticated:
        return redirect("visit_counter")

    if request.method == "POST":
        form = AuthenticationForm(request, data=request.POST)
        if form.is_valid():
            login(request, form.get_user())
            next_url = request.POST.get("next") or request.GET.get("next")
            return redirect(next_url or "visit_counter")
    else:
        form = AuthenticationForm(request)

    return render(request, "tracker/login.html", {"form": form})


def logout_view(request):
    if request.method == "POST":
        logout(request)
    return redirect("login")


@login_required
def visit_counter_view(request):
    visit_obj, _ = VisitCount.objects.get_or_create(user=request.user)
    VisitCount.objects.filter(pk=visit_obj.pk).update(count=F("count") + 1)
    visit_obj.refresh_from_db()

    return render(
        request,
        "tracker/visit_counter.html",
        {"visits": visit_obj.count},
    )