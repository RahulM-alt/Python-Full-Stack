from django import forms  # type: ignore[import-not-found]

class UserColorForm(forms.Form):
    name = forms.CharField(max_length=100, label="Your Name")
    color = forms.CharField(max_length=50, label="Favorite Color")