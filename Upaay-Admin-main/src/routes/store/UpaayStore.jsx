// 🔹 UpaayStore.js
import React, { useEffect, useState } from "react";
import {
  collection,
  doc,
  getDocs,
  addDoc,
  updateDoc,
  deleteDoc,
} from "firebase/firestore";
import { db as firestore, storage } from "../../firebase.config";
import { ref, uploadBytes, getDownloadURL } from "firebase/storage";
import {
  Typography,
  TextField,
  Button,
  Grid,
  Card,
  CardContent,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  IconButton,
  Box,
  FormControlLabel,
  Switch,
} from "@mui/material";
import EditIcon from "@mui/icons-material/Edit";
import DeleteIcon from "@mui/icons-material/Delete";
import styled from "styled-components";
import { CircularProgress } from "@mui/material";
import { useNavigate } from "react-router-dom";

// 🔹 Styled Components for UI
const Container = styled.div`
  max-width: 1000px;
  margin: auto;
  padding: 20px;
`;

const LoadingConainer = styled.div`
  position: absolute;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  display: flex;
  padding-top: 70%;
  justify-content: center;
  background: rgba(255, 255, 255, 0.8);
  z-index: 10;
`;

const ProductForm = styled.div`
  display: flex;
  flex-direction: column;
  gap: 12px;
  margin-bottom: 20px;
`;
const ProductCard = styled(Card)`
  display: flex;
  justify-content: space-between;
  margin-bottom: 16px;
  box-shadow: 0px 4px 10px rgba(0, 0, 0, 0.1);
`;
// const ProductDetails = styled(CardContent)`
//   flex: 1;
// `;
// const ImagePreview = styled.img`
//   width: 120px;
//   height: 120px;
//   object-fit: cover;
//   border-radius: 8px;
// `;

const UpaayStore = () => {
  const [products, setProducts] = useState([]);
  const [newProduct, setNewProduct] = useState({
    name: "",
    price: "",
    comparedPrice: "",
    description: "",
    images: [],
    inStock: true, // ✅ default to true
  });

  const [selectedImages, setSelectedImages] = useState([]);
  const [editProduct, setEditProduct] = useState(null);
  const [openDialog, setOpenDialog] = useState(false);
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();

  useEffect(() => {
    setLoading(true);
    const fetchProducts = async () => {
      const querySnapshot = await getDocs(collection(firestore, "products"));
      setProducts(
        querySnapshot.docs.map((doc) => ({ id: doc.id, ...doc.data() }))
      );
      setLoading(false);
    };
    fetchProducts();
  }, []);

  const handleChange = (e) => {
    setNewProduct({ ...newProduct, [e.target.name]: e.target.value });
  };

  const handleImageSelect = (e) => {
    setSelectedImages(Array.from(e.target.files));
  };

  const addProduct = async () => {
    if (
      !newProduct.name ||
      !newProduct.price ||
      !newProduct.description ||
      selectedImages.length === 0
    ) {
      alert("Please fill all required fields and select at least one image.");
      return;
    }

    const isConfirmed = window.confirm(
      "Are you sure you want to add the product?"
    );
    if (!isConfirmed) return;

    setLoading(true);

    const docRef = await addDoc(collection(firestore, "products"), {
      ...newProduct,
      images: [],
      inStock: newProduct.inStock, // ✅ Store inStock flag
    });

    const imageUrls = [];
    for (const file of selectedImages) {
      const imageRef = ref(
        storage,
        `products/${docRef.id}/images/${file.name}`
      );
      await uploadBytes(imageRef, file);
      const url = await getDownloadURL(imageRef);
      imageUrls.push(url);
    }

    await updateDoc(docRef, { images: imageUrls });

    setProducts([
      ...products,
      { id: docRef.id, ...newProduct, images: imageUrls },
    ]);

    setNewProduct({
      name: "",
      price: "",
      comparedPrice: "",
      description: "",
      images: [],
      inStock: true,
    });

    setLoading(false);
    setSelectedImages([]);
  };

  const openEditDialog = (product) => {
    setEditProduct(product);
    setOpenDialog(true);
  };

  const saveEditProduct = async () => {
    if (!editProduct) return;

    const isConfirmed = window.confirm("Are you sure?");
    if (!isConfirmed) return;

    setLoading(true);

    await updateDoc(doc(firestore, "products", editProduct.id), editProduct);
    setProducts(
      products.map((prod) => (prod.id === editProduct.id ? editProduct : prod))
    );
    setOpenDialog(false);
    setLoading(false);
  };

  const deleteProduct = async (id) => {
    const isConfirmed = window.confirm(
      "Are you sure you want to delete this product?"
    );
    if (!isConfirmed) return;

    setLoading(true);
    await deleteDoc(doc(firestore, "products", id));
    setLoading(false);
    setProducts(products.filter((prod) => prod.id !== id));
  };

  return (
    <Container>
      <Typography
        variant="h4"
        gutterBottom
        sx={{ fontWeight: 600, marginBottom: 4 }}
      >
        🛍️ Upaay Store - Product Manager
      </Typography>

      <Button
        variant="contained"
        color="primary"
        onClick={() => {
          navigate("/orders");
        }}
        sx={{
          mt: 2,
          width: "100%",
          backgroundColor: "#1f130a",
          fontWeight: "bold",
          paddingY: 1,
          marginBottom: "40px",
        }}
      >
        🚀 View Orders
      </Button>

      <ProductForm elevation={3}>
        <Typography variant="h6" gutterBottom>
          Add New Product
        </Typography>

        <TextField
          label="Product Name"
          name="name"
          value={newProduct.name}
          onChange={handleChange}
          fullWidth
        />
        <TextField
          label="Price (₹)"
          name="price"
          value={newProduct.price}
          onChange={handleChange}
          fullWidth
          type="number"
        />
        <TextField
          label="Compared Price (₹)"
          name="comparedPrice"
          value={newProduct.comparedPrice}
          onChange={handleChange}
          fullWidth
          type="number"
        />
        <TextField
          label="Description"
          name="description"
          value={newProduct.description}
          onChange={handleChange}
          fullWidth
          multiline
          rows={4}
        />

        <FormControlLabel
          control={
            <Switch
              checked={newProduct.inStock}
              onChange={(e) =>
                setNewProduct({ ...newProduct, inStock: e.target.checked })
              }
            />
          }
          label="In Stock"
        />

        <Box>
          <input
            type="file"
            accept="image/*"
            multiple
            onChange={handleImageSelect}
          />
          {selectedImages.length > 0 && (
            <Box display="flex" flexWrap="wrap" gap={3} mt={2}>
              {selectedImages.map((file, idx) => (
                <Box key={idx} position="relative" textAlign="center">
                  <img
                    src={URL.createObjectURL(file)}
                    alt={`preview-${idx}`}
                    style={{
                      width: 120,
                      height: 120,
                      objectFit: "cover",
                      borderRadius: 8,
                      boxShadow: "0 2px 6px rgba(0,0,0,0.15)",
                    }}
                  />
                  <IconButton
                    size="small"
                    sx={{
                      position: "absolute",
                      top: 4,
                      right: 4,
                      background: "rgba(255,255,255,0.8)",
                      "&:hover": { background: "#f44336", color: "white" },
                      zIndex: 2,
                    }}
                    onClick={() => {
                      const updated = [...selectedImages];
                      updated.splice(idx, 1);
                      setSelectedImages(updated);
                    }}
                  >
                    ✕
                  </IconButton>
                  <Typography variant="caption" display="block" sx={{ mt: 1 }}>
                    ProductImage{idx + 1}
                  </Typography>
                </Box>
              ))}
            </Box>
          )}
        </Box>

        <Button
          variant="contained"
          color="primary"
          onClick={addProduct}
          sx={{
            mt: 3,
            backgroundColor: "#1f130a",
            fontWeight: "bold",
            paddingY: 1,
          }}
        >
          🚀 Add Product
        </Button>
      </ProductForm>

      <Typography variant="h5" gutterBottom sx={{ fontWeight: 500, mt: 4 }}>
        🧾 Existing Products
      </Typography>

      <Grid container spacing={3}>
        {products.length === 0 ? (
          <Typography sx={{ marginTop: "20px" }}>
            No products added yet.
          </Typography>
        ) : (
          products.map((product) => (
            <Grid item xs={12} md={6} lg={4} key={product.id}>
              <ProductCard>
                <Box
                  display="flex"
                  flexDirection="column"
                  alignItems="center"
                  p={2}
                >
                  {product.images?.[0] && (
                    <img
                      src={product.images[0]}
                      alt={product.name}
                      style={{
                        width: "100%",
                        height: 180,
                        objectFit: "cover",
                        borderRadius: 8,
                        marginBottom: 10,
                      }}
                    />
                  )}
                  <Typography variant="h6">{product.name}</Typography>
                  <Typography variant="body1">
                    ₹{product.price}{" "}
                    {product.comparedPrice && (
                      <s style={{ marginLeft: 8 }}>₹{product.comparedPrice}</s>
                    )}
                  </Typography>
                  <Typography variant="body2" sx={{ mt: 1 }}>
                    {product.description}
                  </Typography>

                  <Typography
                    variant="caption"
                    color={product.inStock ? "green" : "error"}
                    sx={{ mt: 1 }}
                  >
                    {product.inStock ? "In Stock" : "Out of Stock"}
                  </Typography>

                  <Box mt={2}>
                    <IconButton onClick={() => openEditDialog(product)}>
                      <EditIcon color="primary" />
                    </IconButton>
                    <IconButton onClick={() => deleteProduct(product.id)}>
                      <DeleteIcon color="error" />
                    </IconButton>
                  </Box>
                </Box>
              </ProductCard>
            </Grid>
          ))
        )}
      </Grid>

      <Dialog
        open={openDialog}
        onClose={() => setOpenDialog(false)}
        fullWidth
        maxWidth="sm"
      >
        <DialogTitle>Edit Product</DialogTitle>
        <DialogContent>
          <TextField
            label="Product Name"
            name="name"
            value={editProduct?.name || ""}
            onChange={(e) =>
              setEditProduct({ ...editProduct, name: e.target.value })
            }
            fullWidth
          />
          <TextField
            label="Price (₹)"
            name="price"
            value={editProduct?.price || ""}
            onChange={(e) =>
              setEditProduct({ ...editProduct, price: e.target.value })
            }
            fullWidth
            type="number"
          />
          <TextField
            label="Compared Price (₹)"
            name="comparedPrice"
            value={editProduct?.comparedPrice || ""}
            onChange={(e) =>
              setEditProduct({ ...editProduct, comparedPrice: e.target.value })
            }
            fullWidth
            type="number"
          />
          <TextField
            label="Description"
            name="description"
            value={editProduct?.description || ""}
            onChange={(e) =>
              setEditProduct({ ...editProduct, description: e.target.value })
            }
            multiline
            rows={4}
            fullWidth
          />

          <FormControlLabel
            control={
              <Switch
                checked={editProduct?.inStock ?? true}
                onChange={(e) =>
                  setEditProduct({
                    ...editProduct,
                    inStock: e.target.checked,
                  })
                }
              />
            }
            label="In Stock"
          />
        </DialogContent>
        <DialogActions>
          <Button onClick={() => setOpenDialog(false)}>Cancel</Button>
          <Button variant="contained" color="primary" onClick={saveEditProduct}>
            Save Changes
          </Button>
        </DialogActions>
      </Dialog>

      {loading && (
        <LoadingConainer>
          <CircularProgress />
        </LoadingConainer>
      )}
    </Container>
  );
};

export default UpaayStore;
