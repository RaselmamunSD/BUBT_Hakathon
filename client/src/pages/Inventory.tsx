import { useEffect, useState } from 'react'
import api from '../lib/api'
import { Button } from '../components/ui/button'
import { Input } from '../components/ui/input'
import { Label } from '../components/ui/label'
import { Card, CardContent, CardHeader, CardTitle } from '../components/ui/card'
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from '../components/ui/dialog'
import { Plus, AlertTriangle, X, Image as ImageIcon } from 'lucide-react'

interface InventoryItem {
  id: number
  item_name: string
  quantity: number
  unit: string
  purchase_date: string
  expiration_date: string | null
  category: string
  image?: string | null
  image_url?: string | null
}

interface FoodItem {
  id: number
  name: string
  category: string
  typical_expiration_days: number
  sample_cost_per_unit: number
  unit: string
  image?: string | null
  image_url?: string | null
}

export default function Inventory() {
  const [items, setItems] = useState<InventoryItem[]>([])
  const [foodItems, setFoodItems] = useState<FoodItem[]>([])
  const [loading, setLoading] = useState(true)
  const [submitting, setSubmitting] = useState(false)
  const [dialogOpen, setDialogOpen] = useState(false)
  const [filterCategory, setFilterCategory] = useState('')
  const [formData, setFormData] = useState({
    item_name: '',
    quantity: '',
    unit: 'unit',
    purchase_date: new Date().toISOString().split('T')[0],
    expiration_date: '',
    category: '',
    image: null as File | null,
  })
  const [imagePreview, setImagePreview] = useState<string | null>(null)

  useEffect(() => {
    fetchInventory()
    fetchFoodItems()
  }, [])

  const fetchInventory = async () => {
    try {
      const response = await api.get('/inventory/')
      setItems(response.data.results || response.data)
    } catch (error) {
      console.error('Failed to fetch inventory:', error)
    } finally {
      setLoading(false)
    }
  }

  const fetchFoodItems = async () => {
    try {
      const response = await api.get('/food-items/')
      setFoodItems(response.data.results || response.data)
    } catch (error) {
      console.error('Failed to fetch food items:', error)
    }
  }

  const handleImageChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0]
    if (file) {
      // Validate file type
      if (!file.type.startsWith('image/')) {
        alert('Please select an image file')
        return
      }
      // Validate file size (max 5MB)
      if (file.size > 5 * 1024 * 1024) {
        alert('Image size should be less than 5MB')
        return
      }
      setFormData({ ...formData, image: file })
      // Create preview
      const reader = new FileReader()
      reader.onloadend = () => {
        setImagePreview(reader.result as string)
      }
      reader.readAsDataURL(file)
    }
  }

  const handleRemoveImage = () => {
    setFormData({ ...formData, image: null })
    setImagePreview(null)
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    e.stopPropagation()
    
    // Validate required fields
    if (!formData.item_name || !formData.quantity) {
      alert('Please fill in all required fields (Item Name and Quantity)')
      return
    }
    
    // Validate quantity is a valid number
    const quantityNum = parseFloat(formData.quantity)
    if (isNaN(quantityNum) || quantityNum <= 0) {
      alert('Please enter a valid quantity (greater than 0)')
      return
    }
    
    setSubmitting(true)
    
    try {
      const formDataToSend = new FormData()
      formDataToSend.append('item_name', formData.item_name.trim())
      formDataToSend.append('quantity', quantityNum.toString())
      formDataToSend.append('unit', formData.unit || 'unit')
      formDataToSend.append('purchase_date', formData.purchase_date)
      if (formData.expiration_date) {
        formDataToSend.append('expiration_date', formData.expiration_date)
      }
      if (formData.category) {
        formDataToSend.append('category', formData.category.trim())
      }
      if (formData.image) {
        formDataToSend.append('image', formData.image)
      }
      
      console.log('Sending inventory item:', {
        item_name: formData.item_name,
        quantity: quantityNum,
        unit: formData.unit,
        has_image: !!formData.image,
      })

      const response = await api.post('/inventory/', formDataToSend)
      console.log('Item created successfully:', response.data)
      
      // Reset form
      setFormData({
        item_name: '',
        quantity: '',
        unit: 'unit',
        purchase_date: new Date().toISOString().split('T')[0],
        expiration_date: '',
        category: '',
        image: null,
      })
      setImagePreview(null)
      setDialogOpen(false)
      
      // Refresh inventory list
      await fetchInventory()
    } catch (error: any) {
      console.error('Failed to create item:', error)
      console.error('Error response:', error.response)
      console.error('Error data:', error.response?.data)
      
      let errorMessage = 'Failed to create item. Please try again.'
      
      if (error.response?.data) {
        const errorData = error.response.data
        if (typeof errorData === 'string') {
          errorMessage = errorData
        } else if (errorData.detail) {
          errorMessage = errorData.detail
        } else if (errorData.error) {
          errorMessage = errorData.error
        } else {
          // Get first error from any field
          const firstError = Object.values(errorData)[0]
          if (Array.isArray(firstError)) {
            errorMessage = firstError[0]
          } else if (typeof firstError === 'string') {
            errorMessage = firstError
          }
        }
      } else if (error.message) {
        errorMessage = error.message
      }
      
      alert(errorMessage)
    } finally {
      setSubmitting(false)
    }
  }

  const handleDelete = async (id: number) => {
    if (window.confirm('Are you sure you want to delete this item?')) {
      try {
        await api.delete(`/inventory/${id}/`)
        fetchInventory()
      } catch (error) {
        console.error('Failed to delete item:', error)
      }
    }
  }


  const filteredItems = filterCategory
    ? items.filter((item) => item.category.toLowerCase().includes(filterCategory.toLowerCase()))
    : items

  const expiringSoon = items.filter((item) => {
    if (!item.expiration_date) return false
    const expDate = new Date(item.expiration_date)
    const today = new Date()
    const daysUntilExp = Math.ceil((expDate.getTime() - today.getTime()) / (1000 * 60 * 60 * 24))
    return daysUntilExp <= 7 && daysUntilExp >= 0
  })

  if (loading) {
    return <div>Loading...</div>
  }

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <h1 className="text-2xl sm:text-3xl font-bold">Inventory</h1>
          <p className="text-sm sm:text-base text-muted-foreground">Manage your food inventory</p>
        </div>
        <Dialog open={dialogOpen} onOpenChange={setDialogOpen}>
          <DialogTrigger asChild>
            <Button className="w-full sm:w-auto">
              <Plus className="h-4 w-4 mr-2" />
              Add Item
            </Button>
          </DialogTrigger>
          <DialogContent className="max-w-[95vw] sm:max-w-md max-h-[90vh] overflow-y-auto">
            <DialogHeader>
              <DialogTitle>Add Inventory Item</DialogTitle>
            </DialogHeader>
            <form onSubmit={handleSubmit} className="space-y-4">
                <div className="space-y-2">
                  <Label>Item Image (Optional)</Label>
                  <div className="flex flex-col sm:flex-row items-start sm:items-center gap-4">
                    <div className="relative flex-shrink-0">
                      {imagePreview ? (
                        <div className="relative">
                          <img
                            src={imagePreview}
                            alt="Item preview"
                            className="w-20 h-20 sm:w-24 sm:h-24 rounded-lg object-cover border-2 border-primary"
                          />
                          <button
                            type="button"
                            onClick={handleRemoveImage}
                            className="absolute -top-2 -right-2 bg-red-500 text-white rounded-full p-1 hover:bg-red-600"
                          >
                            <X className="h-3 w-3 sm:h-4 sm:w-4" />
                          </button>
                        </div>
                      ) : (
                        <div className="w-20 h-20 sm:w-24 sm:h-24 rounded-lg border-2 border-dashed border-gray-300 flex items-center justify-center bg-gray-50">
                          <ImageIcon className="h-6 w-6 sm:h-8 sm:w-8 text-gray-400" />
                        </div>
                      )}
                    </div>
                    <div className="flex-1 w-full sm:w-auto">
                      <label
                        htmlFor="item_image"
                        className="cursor-pointer inline-flex items-center justify-center rounded-md text-sm font-medium ring-offset-background transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50 border border-input bg-background hover:bg-accent hover:text-accent-foreground h-10 px-4 py-2 w-full sm:w-auto"
                      >
                        <ImageIcon className="h-4 w-4 mr-2" />
                        {formData.image ? 'Change Image' : 'Upload Image'}
                      </label>
                      <input
                        id="item_image"
                        type="file"
                        accept="image/*"
                        onChange={handleImageChange}
                        className="hidden"
                      />
                      <p className="text-xs text-muted-foreground mt-1">
                        JPG, PNG (Max 5MB)
                      </p>
                    </div>
                  </div>
                </div>
                <div className="space-y-2">
                  <Label htmlFor="item_name">Item Name *</Label>
                  <Input
                    id="item_name"
                    value={formData.item_name}
                    onChange={(e) => setFormData({ ...formData, item_name: e.target.value })}
                    required
                  />
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label htmlFor="quantity">Quantity *</Label>
                    <Input
                      id="quantity"
                      type="number"
                      step="0.01"
                      min="0.01"
                      value={formData.quantity}
                      onChange={(e) => setFormData({ ...formData, quantity: e.target.value })}
                      required
                      className="w-full"
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="unit">Unit</Label>
                    <Input
                      id="unit"
                      value={formData.unit}
                      onChange={(e) => setFormData({ ...formData, unit: e.target.value })}
                      placeholder="kg, g, pcs, etc."
                      className="w-full"
                    />
                  </div>
                </div>
                <div className="space-y-2">
                  <Label htmlFor="category">Category</Label>
                  <Input
                    id="category"
                    value={formData.category}
                    onChange={(e) => setFormData({ ...formData, category: e.target.value })}
                    placeholder="e.g., fruit, vegetable, dairy"
                  />
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label htmlFor="purchase_date">Purchase Date</Label>
                    <Input
                      id="purchase_date"
                      type="date"
                      value={formData.purchase_date}
                      onChange={(e) => setFormData({ ...formData, purchase_date: e.target.value })}
                      className="w-full"
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="expiration_date">Expiration Date</Label>
                    <Input
                      id="expiration_date"
                      type="date"
                      value={formData.expiration_date}
                      onChange={(e) => setFormData({ ...formData, expiration_date: e.target.value })}
                      className="w-full"
                    />
                  </div>
                </div>
                <div className="flex flex-col sm:flex-row gap-2 pt-2">
                  <Button 
                    type="submit" 
                    className="w-full sm:flex-1"
                    disabled={!formData.item_name || !formData.quantity || submitting}
                  >
                    {submitting ? 'Adding...' : 'Add Item'}
                  </Button>
                  <Button
                    type="button"
                    variant="outline"
                    onClick={() => {
                      setDialogOpen(false)
                      setFormData({
                        item_name: '',
                        quantity: '',
                        unit: 'unit',
                        purchase_date: new Date().toISOString().split('T')[0],
                        expiration_date: '',
                        category: '',
                        image: null,
                      })
                      setImagePreview(null)
                    }}
                    className="w-full sm:w-auto"
                  >
                    Cancel
                  </Button>
                </div>
            </form>
          </DialogContent>
          </Dialog>
        </div>

      {expiringSoon.length > 0 && (
        <Card className="border-orange-200 bg-orange-50">
          <CardHeader>
            <CardTitle className="flex items-center gap-2 text-orange-800">
              <AlertTriangle className="h-5 w-5" />
              Items Expiring Soon (Next 7 Days)
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-2">
              {expiringSoon.map((item) => (
                <div key={item.id} className="p-2 bg-white rounded border border-orange-200">
                  <p className="font-medium">{item.item_name}</p>
                  <p className="text-sm text-muted-foreground">
                    Expires: {item.expiration_date}
                  </p>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      )}

      <div className="space-y-2">
        <Input
          placeholder="Filter by category..."
          value={filterCategory}
          onChange={(e) => setFilterCategory(e.target.value)}
        />
      </div>

      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
        {filteredItems.length > 0 ? (
          filteredItems.map((item) => (
            <Card key={item.id}>
              <CardHeader>
                <CardTitle className="text-lg">{item.item_name}</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-2">
                  {(item.image_url || item.image) && (
                    <div className="mb-3">
                      <img
                        src={item.image_url || item.image}
                        alt={item.item_name}
                        className="w-full h-48 object-cover rounded-lg border"
                        onError={(e) => {
                          (e.target as HTMLImageElement).style.display = 'none'
                        }}
                      />
                    </div>
                  )}
                  <p className="text-sm">
                    <span className="font-medium">Quantity:</span> {item.quantity} {item.unit}
                  </p>
                  {item.category && (
                    <p className="text-sm">
                      <span className="font-medium">Category:</span> {item.category}
                    </p>
                  )}
                  <p className="text-sm">
                    <span className="font-medium">Purchase Date:</span> {item.purchase_date}
                  </p>
                  {item.expiration_date && (
                    <p className="text-sm">
                      <span className="font-medium">Expires:</span> {item.expiration_date}
                    </p>
                  )}
                  <Button
                    variant="destructive"
                    size="sm"
                    className="w-full mt-4"
                    onClick={() => handleDelete(item.id)}
                  >
                    Remove
                  </Button>
                </div>
              </CardContent>
            </Card>
          ))
        ) : (
          <Card className="col-span-full">
            <CardContent className="pt-6">
              <p className="text-center text-muted-foreground">No items in inventory. Add your first item!</p>
            </CardContent>
          </Card>
        )}
      </div>

      {/* Food Items by Category */}
      {foodItems.length > 0 && (
        <div className="space-y-6 mt-8">
          <div>
            <h2 className="text-2xl font-bold mb-4">Available Food Items</h2>
            <p className="text-muted-foreground mb-6">Browse food items by category</p>
          </div>
          
          {Object.entries(
            foodItems.reduce((acc, item) => {
              const category = item.category || 'other'
              if (!acc[category]) {
                acc[category] = []
              }
              acc[category].push(item)
              return acc
            }, {} as Record<string, FoodItem[]>)
          ).map(([category, items]) => (
            <div key={category} className="space-y-4">
              <h3 className="text-xl font-semibold capitalize text-primary">
                {category.replace('_', ' ')}
              </h3>
              <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
                {items.map((item) => (
                  <Card key={item.id} className="overflow-hidden hover:shadow-lg transition-shadow">
                    {item.image_url && (
                      <div className="w-full h-40 overflow-hidden">
                        <img
                          src={item.image_url}
                          alt={item.name}
                          className="w-full h-full object-cover"
                          onError={(e) => {
                            (e.target as HTMLImageElement).style.display = 'none'
                          }}
                        />
                      </div>
                    )}
                    <CardHeader>
                      <CardTitle className="text-lg">{item.name}</CardTitle>
                    </CardHeader>
                    <CardContent>
                      <div className="space-y-2 text-sm">
                        <p className="text-muted-foreground">
                          <span className="font-medium">Expires in:</span> {item.typical_expiration_days} days
                        </p>
                        <p className="text-muted-foreground">
                          <span className="font-medium">Cost:</span> ${item.sample_cost_per_unit} / {item.unit}
                        </p>
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  )
}

