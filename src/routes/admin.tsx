import { createFileRoute } from "@tanstack/react-router";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { getPopupConfig, updatePopupConfig, uploadPoster } from "@/lib/popup-server";
import { getProperties, saveProperty, deleteProperty, type Property } from "@/lib/properties-server";
import { useState } from "react";
import { Switch } from "@/components/ui/switch";
import { Label } from "@/components/ui/label";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { Link } from "@tanstack/react-router";
import { Trash2, Edit, Plus, Image as ImageIcon } from "lucide-react";

export const Route = createFileRoute("/admin")({
  loader: async () => {
    const popupConfig = await getPopupConfig();
    const properties = await getProperties();
    return { popupConfig, properties };
  },
  component: AdminPage,
});

function AdminPage() {
  const initialData = Route.useLoaderData();
  const queryClient = useQueryClient();
  
  return (
    <div className="min-h-screen bg-background flex flex-col">
      <header className="border-b border-border bg-card sticky top-0 z-50">
        <div className="mx-auto max-w-5xl container-px h-16 flex items-center justify-between">
          <div className="font-semibold text-lg flex items-center gap-3">
            <img src="/BADRA.svg" alt="Badra Logo" className="h-8 w-auto object-contain" />
            <span className="hidden sm:inline">Admin Panel</span>
          </div>
          <Link to="/" className="text-sm font-medium text-muted-foreground hover:text-foreground transition-colors px-4 py-2 border border-border rounded-md hover:bg-muted">
            Return to Site
          </Link>
        </div>
      </header>

      <main className="flex-1 py-10">
        <div className="mx-auto max-w-5xl container-px">
          <h1 className="text-3xl font-semibold mb-8">Dashboard Overview</h1>
          
          <Tabs defaultValue="properties" className="w-full">
            <TabsList className="mb-8">
              <TabsTrigger value="properties">Properties Manager</TabsTrigger>
              <TabsTrigger value="popup">Popup Poster</TabsTrigger>
            </TabsList>
            
            <TabsContent value="properties">
              <PropertiesManager initialProperties={initialData.properties} queryClient={queryClient} />
            </TabsContent>
            
            <TabsContent value="popup">
              <PopupManager initialConfig={initialData.popupConfig} queryClient={queryClient} />
            </TabsContent>
          </Tabs>
        </div>
      </main>
    </div>
  );
}

function PropertiesManager({ initialProperties, queryClient }: { initialProperties: Property[], queryClient: any }) {
  const { data: properties } = useQuery({
    queryKey: ["properties"],
    queryFn: () => getProperties(),
    initialData: initialProperties,
  });

  const [isOpen, setIsOpen] = useState(false);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [formData, setFormData] = useState({ name: "", location: "", price: "", tag: "", imgUrl: "", base64: "", extension: "" });
  const [isUploading, setIsUploading] = useState(false);

  const saveMutation = useMutation({
    mutationFn: (data: Parameters<typeof saveProperty>[0]["data"]) => saveProperty({ data }),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["properties"] });
      setIsOpen(false);
      resetForm();
    },
  });

  const deleteMutation = useMutation({
    mutationFn: (id: string) => deleteProperty({ data: { id } }),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["properties"] });
    },
  });

  const resetForm = () => {
    setFormData({ name: "", location: "", price: "", tag: "", imgUrl: "", base64: "", extension: "" });
    setEditingId(null);
  };

  const handleEdit = (p: Property) => {
    setFormData({ ...p, base64: "", extension: "" });
    setEditingId(p.id);
    setIsOpen(true);
  };

  const handleDelete = (id: string) => {
    if (confirm("Are you sure you want to delete this property?")) {
      deleteMutation.mutate(id);
    }
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    setIsUploading(true);
    const reader = new FileReader();
    reader.onload = () => {
      setFormData(prev => ({
        ...prev,
        base64: reader.result as string,
        extension: file.name.split(".").pop() || "jpg"
      }));
      setIsUploading(false);
    };
    reader.readAsDataURL(file);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    saveMutation.mutate({
      id: editingId || undefined,
      ...formData
    });
  };

  return (
    <Card>
      <CardHeader className="flex flex-row items-center justify-between">
        <div>
          <CardTitle>Properties</CardTitle>
          <CardDescription>Manage your featured properties displayed on the home page.</CardDescription>
        </div>
        <Dialog open={isOpen} onOpenChange={(v) => { setIsOpen(v); if(!v) resetForm(); }}>
          <DialogTrigger asChild>
            <Button className="bg-navy hover:bg-navy-deep text-white gap-2">
              <Plus className="w-4 h-4" /> Add Property
            </Button>
          </DialogTrigger>
          <DialogContent className="max-w-md">
            <DialogHeader>
              <DialogTitle>{editingId ? "Edit Property" : "Add New Property"}</DialogTitle>
            </DialogHeader>
            <form onSubmit={handleSubmit} className="space-y-4 mt-4">
              <div className="space-y-2">
                <Label>Property Name</Label>
                <Input required value={formData.name} onChange={e => setFormData({...formData, name: e.target.value})} placeholder="e.g. Emerald Greens Villas" />
              </div>
              <div className="space-y-2">
                <Label>Location</Label>
                <Input required value={formData.location} onChange={e => setFormData({...formData, location: e.target.value})} placeholder="e.g. North Bengaluru" />
              </div>
              <div className="space-y-2">
                <Label>Price</Label>
                <Input required value={formData.price} onChange={e => setFormData({...formData, price: e.target.value})} placeholder="e.g. ₹2.4 Cr onwards" />
              </div>
              <div className="space-y-2">
                <Label>Tag / Category</Label>
                <Input required value={formData.tag} onChange={e => setFormData({...formData, tag: e.target.value})} placeholder="e.g. Premium Villas" />
              </div>
              <div className="space-y-2">
                <Label>Property Image</Label>
                <Input type="file" accept="image/*" onChange={handleFileChange} />
                {(formData.base64 || formData.imgUrl) && (
                  <div className="mt-2 h-32 w-full rounded-md border border-border overflow-hidden">
                    <img src={formData.base64 || formData.imgUrl} alt="Preview" className="w-full h-full object-cover" />
                  </div>
                )}
              </div>
              <Button type="submit" disabled={saveMutation.isPending || isUploading} className="w-full bg-gold text-navy-deep hover:brightness-110">
                {saveMutation.isPending ? "Saving..." : "Save Property"}
              </Button>
            </form>
          </DialogContent>
        </Dialog>
      </CardHeader>
      <CardContent>
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {properties?.map(p => (
            <div key={p.id} className="border border-border rounded-xl overflow-hidden group">
              <div className="h-40 w-full bg-muted relative">
                {p.imgUrl ? (
                  <img src={p.imgUrl} alt={p.name} className="w-full h-full object-cover" />
                ) : (
                  <div className="flex items-center justify-center w-full h-full"><ImageIcon className="w-8 h-8 text-muted-foreground/50" /></div>
                )}
                <div className="absolute top-2 right-2 bg-background/90 backdrop-blur text-xs font-semibold px-2 py-1 rounded">
                  {p.tag}
                </div>
              </div>
              <div className="p-4 bg-background">
                <h3 className="font-semibold text-lg line-clamp-1">{p.name}</h3>
                <p className="text-muted-foreground text-sm mt-1">{p.location}</p>
                <p className="text-navy font-semibold mt-2">{p.price}</p>
                <div className="flex items-center gap-2 mt-4 pt-4 border-t border-border">
                  <Button variant="outline" size="sm" className="flex-1 gap-2" onClick={() => handleEdit(p)}>
                    <Edit className="w-3.5 h-3.5" /> Edit
                  </Button>
                  <Button variant="destructive" size="sm" className="px-3" onClick={() => handleDelete(p.id)}>
                    <Trash2 className="w-3.5 h-3.5" />
                  </Button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </CardContent>
    </Card>
  );
}

function PopupManager({ initialConfig, queryClient }: { initialConfig: any, queryClient: any }) {
  const { data: config } = useQuery({
    queryKey: ["popupConfig"],
    queryFn: () => getPopupConfig(),
    initialData: initialConfig,
  });

  const [isUploading, setIsUploading] = useState(false);

  const updateMutation = useMutation({
    mutationFn: (data: Parameters<typeof updatePopupConfig>[0]["data"]) => 
      updatePopupConfig({ data }),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["popupConfig"] });
    },
  });

  const handleToggle = (checked: boolean) => {
    updateMutation.mutate({ enabled: checked });
  };

  const handleFileChange = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    setIsUploading(true);
    const reader = new FileReader();
    reader.onload = async () => {
      const base64 = reader.result as string;
      const extension = file.name.split(".").pop() || "jpg";
      
      try {
        const { imageUrl } = await uploadPoster({ data: { base64, extension } });
        await updateMutation.mutateAsync({ imageUrl });
      } catch (err) {
        console.error("Upload failed", err);
      } finally {
        setIsUploading(false);
      }
    };
    reader.readAsDataURL(file);
  };

  return (
    <Card>
      <CardHeader>
        <CardTitle>Home Page Popup Poster</CardTitle>
        <CardDescription>
          Manage the promotional poster that appears when visitors land on the homepage.
        </CardDescription>
      </CardHeader>
      <CardContent className="space-y-8">
        <div className="flex items-center space-x-4">
          <Switch 
            id="popup-enabled" 
            checked={config?.enabled || false}
            onCheckedChange={handleToggle}
            disabled={updateMutation.isPending}
          />
          <Label htmlFor="popup-enabled" className="text-base font-medium">
            Enable Popup Poster
          </Label>
        </div>

        <div className="space-y-4">
          <Label className="text-base font-medium">Upload New Poster</Label>
          <div className="flex items-center gap-4">
            <input 
              type="file" 
              accept="image/*" 
              onChange={handleFileChange}
              className="block w-full text-sm text-slate-500
                file:mr-4 file:py-2 file:px-4
                file:rounded-full file:border-0
                file:text-sm file:font-semibold
                file:bg-gold/20 file:text-navy-deep
                hover:file:bg-gold/30"
            />
          </div>
          {isUploading && <p className="text-sm text-muted-foreground">Uploading...</p>}
        </div>

        {config?.imageUrl && (
          <div className="mt-8 border border-border rounded-xl p-4 bg-muted/50">
            <p className="text-sm text-muted-foreground mb-4">Current Poster Preview:</p>
            <img 
              src={config.imageUrl} 
              alt="Popup preview" 
              className="max-w-md w-full h-auto rounded-lg shadow-md"
            />
          </div>
        )}
      </CardContent>
    </Card>
  );
}
