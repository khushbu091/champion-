from django.http import JsonResponse
from django.views.decorators.csrf import csrf_exempt
import json
from .models import Contact
from django.forms.models import model_to_dict

@csrf_exempt
def contact_api(request):
    if request.method == "POST":
        data = json.loads(request.body)

        Contact.objects.create(
            name=data.get("name"),
            email=data.get("email"),
            phone=data.get("phone"),
            topic=data.get("topic"),
            message=data.get("message")
        )

        return JsonResponse({"message": "Saved successfully"})
    # 👇 GET request ke liye
    if request.method == "GET":
        contacts = Contact.objects.all()
        data = [model_to_dict(c) for c in contacts]
        return JsonResponse(data, safe=False)