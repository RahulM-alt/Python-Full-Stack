from rest_framework.decorators import api_view
from rest_framework.response import Response


@api_view(["GET"])
def product_list(request):
  products = [
      {
          "name": "Wireless Mouse",
          "price": 799.00,
          "category": "Electronics",
      },
      {
          "name": "Stainless Steel Water Bottle",
          "price": 499.00,
          "category": "Home & Kitchen",
      },
      {
          "name": "Notebook A5",
          "price": 149.00,
          "category": "Stationery",
      },
  ]
  return Response({"products": products})