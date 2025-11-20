from django.contrib import admin
from django.contrib.auth.admin import UserAdmin as BaseUserAdmin
from .models import User, FoodItem, InventoryItem, ConsumptionLog, Resource, FoodImage, ChatMessage


@admin.register(User)
class UserAdmin(BaseUserAdmin):
    list_display = ('email', 'full_name', 'household_size', 'location')
    fieldsets = BaseUserAdmin.fieldsets + (
        ('Additional Info', {'fields': ('full_name', 'household_size', 'dietary_preferences', 
                                       'budget_range', 'location')}),
    )


@admin.register(FoodItem)
class FoodItemAdmin(admin.ModelAdmin):
    list_display = ('name', 'category', 'typical_expiration_days', 'sample_cost_per_unit')
    list_filter = ('category',)


@admin.register(InventoryItem)
class InventoryItemAdmin(admin.ModelAdmin):
    list_display = ('item_name', 'user', 'quantity', 'expiration_date')
    list_filter = ('category', 'user')


@admin.register(ConsumptionLog)
class ConsumptionLogAdmin(admin.ModelAdmin):
    list_display = ('item_name', 'user', 'quantity', 'category', 'date')
    list_filter = ('category', 'date', 'user')


@admin.register(Resource)
class ResourceAdmin(admin.ModelAdmin):
    list_display = ('title', 'category', 'resource_type')
    list_filter = ('category', 'resource_type')


@admin.register(FoodImage)
class FoodImageAdmin(admin.ModelAdmin):
    list_display = ('user', 'uploaded_at', 'ocr_processed')


@admin.register(ChatMessage)
class ChatMessageAdmin(admin.ModelAdmin):
    list_display = ('user', 'created_at')
    list_filter = ('created_at',)

