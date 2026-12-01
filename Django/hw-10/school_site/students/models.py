from django.db import models

class Student(models.Model):
    name = models.CharField(max_length=150)
    student_class = models.CharField(max_length=50) # e.g., "10th Grade"
    age = models.IntegerField()

    def __str__(self):
        return f"{self.name} ({self.student_class})"