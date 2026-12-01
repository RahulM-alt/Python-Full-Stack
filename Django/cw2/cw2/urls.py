from django.contrib import admin  # type: ignore
from django.urls import path
from greet import views

urlpatterns = [
    path('index/', views.index),
]