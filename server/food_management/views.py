from django.http import JsonResponse

def api_root(request):
    """Root endpoint that provides API information"""
    return JsonResponse({
        'message': 'Food Management & Sustainability Platform API',
        'version': '1.0.0',
        'endpoints': {
            'authentication': '/api/auth/',
            'dashboard': '/api/dashboard/',
            'food_items': '/api/food-items/',
            'inventory': '/api/inventory/',
            'logs': '/api/logs/',
            'resources': '/api/resources/',
            'chat': '/api/chat/',
            'ai_features': {
                'consumption_analyzer': '/api/ai/consumption-analyzer/',
                'meal_optimization': '/api/ai/meal-optimization/',
                'expiration_prediction': '/api/ai/expiration-prediction/',
                'waste_estimation': '/api/ai/waste-estimation/',
                'ocr_process': '/api/ai/ocr-process/',
            },
            'admin': '/admin/',
            'admin_analytics': '/api/admin/analytics/',
        },
        'documentation': 'See README.md for API documentation'
    })

def register_redirect(request):
    """Provide helpful information about the registration endpoint"""
    return JsonResponse({
        'message': 'Registration endpoint information',
        'note': 'The /register route is handled by the frontend React app. For API access, use the endpoint below.',
        'api_endpoint': '/api/auth/register/',
        'method': 'POST',
        'frontend_url': 'http://localhost:5173/register (or http://127.0.0.1:5173/register)',
        'backend_api_url': 'http://127.0.0.1:8000/api/auth/register/',
        'example_request': {
            'email': 'user@example.com',
            'password': 'password123',
            'full_name': 'John Doe',
            'household_size': 1,
            'dietary_preferences': 'Vegetarian',
            'budget_range': 50.0,
            'location': 'City, State'
        },
        'instruction': 'If you want to register via the web interface, please visit the frontend URL. If you want to use the API directly, POST to the api_endpoint URL.'
    }, status=200)

