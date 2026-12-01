from django.http import JsonResponse


def product_list(request):
    products = [
        {"name": "Wireless Mouse", "price": 799, "category": "Electronics"},
        {"name": "Mechanical Keyboard", "price": 2499, "category": "Electronics"},
        {"name": "Ceramic Coffee Mug", "price": 349, "category": "Kitchen"},
        {"name": "Notebook A5", "price": 199, "category": "Stationery"},
    ]
    return JsonResponse(products, safe=False)