
from django.urls import path, include
from rest_framework.routers import DefaultRouter

from .views import (
    ProjectViewSet,
    WorkOrderViewSet,
    QualityIssueViewSet,
    SupplierViewSet,
    InventoryItemViewSet,
    ServiceRequestViewSet,
    DocumentViewSet,
    dashboard_summary
)

router = DefaultRouter()

router.register('projects', ProjectViewSet)
router.register('work-orders', WorkOrderViewSet)
router.register('quality-issues', QualityIssueViewSet)
router.register('suppliers', SupplierViewSet)
router.register('inventory', InventoryItemViewSet)
router.register('service-requests', ServiceRequestViewSet)
router.register('documents', DocumentViewSet)

urlpatterns = [
    path('', include(router.urls)),
    path('dashboard/', dashboard_summary),
]
