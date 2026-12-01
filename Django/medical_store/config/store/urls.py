from django.contrib.auth import views as auth_views
from django.shortcuts import redirect
from django.urls import path
from . import views


urlpatterns = [
    path("", lambda request: redirect("dashboard")),

    path("dashboard/", views.dashboard, name="dashboard"),
    path("signup/", views.signup, name="signup"),

    path(
        "login/",
        auth_views.LoginView.as_view(
            template_name="store/login.html",
            redirect_authenticated_user=True,
        ),
        name="login",
    ),

    path("logout/", auth_views.LogoutView.as_view(), name="logout"),
    path("medicines/<int:pk>/edit/", views.edit_medicine, name="edit_medicine"),
    path("medicines/<int:pk>/delete/", views.delete_medicine, name="delete_medicine"),
]