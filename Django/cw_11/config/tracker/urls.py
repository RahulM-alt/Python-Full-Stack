from django.urls import path
from . import views

urlpatterns = [
    path("", views.visit_counter_view, name="visit_counter"),
    path("signup/", views.signup_view, name="signup"),
    path("login/", views.login_view, name="login"),
    path("logout/", views.logout_view, name="logout"),
]