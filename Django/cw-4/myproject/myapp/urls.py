# pyright: reportMissingModuleSource=false
from django.urls import path
from . import views

urlpatterns = [
    path('', views.form_view, name='form_page'),
    path('result/', views.result_view, name='result_page'),
]