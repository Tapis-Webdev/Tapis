export interface Env {
	PRODUCT_STOCK: KVNamespace; // Define KVNamespace for product stock
}

interface Product {
	ID: string;
	Name: string;
	Price: string;
	SalePrice?: string;
	Description: string;
	DesignFor: string;
	Fabtech: string;
	SizeChart:string;
	Fitment: string;
	Type: string;
	Gender: string;
	Series: string;
	Features1: string;
	Features2: string;
	Features3: string;
	Features1label: string;
	Features2label: string;
	Features3label: string;
	Colors: Record<string, Record<string, number>>; // Colors and their available sizes
	Images: Record<string, string>;
	Thumbnail: { [key: string]: string[] };
	PriceCard: string;
}
interface AdsProduct{
	adsID:string;
	colorID:string;
	adsID1:string;
	colorID1:string;
}

export default {
	async fetch(request: Request, env: Env, ctx): Promise<Response> {
	  const url = new URL(request.url);
	  const productId = url.searchParams.get("id");
	  const productID = url.searchParams.get("productID");
	  const color = url.searchParams.get("color");
	  const size = url.searchParams.get("sizes");
	  const action = url.searchParams.get("action");
	  const newPrice = url.searchParams.get("price");
	  const newSizeChart = url.searchParams.get("SizeChart");
	  const newImageURL = url.searchParams.get("Images");
	  const newFeature1 = url.searchParams.get("Feature1");
	  const newFeature2 = url.searchParams.get("Feature2");
	  const newFeature3 = url.searchParams.get("Feature3");
	  const newFeature1label = url.searchParams.get("Feature1label");
	  const newFeature2label = url.searchParams.get("Feature2label");
	  const newFeature3label = url.searchParams.get("Feature3label");
	  const quantity = parseInt(url.searchParams.get("quantity") || "1", 10);
	  const newURL = url.searchParams.get("newURL"); // Get newURL from query string
      const index = parseInt(url.searchParams.get("index") || "0", 10); // Get index (default to 0 if not found)
  
	  // Handle CORS headers
	  const corsHeaders = {
		"Access-Control-Allow-Origin": "*",
		"Access-Control-Allow-Methods": "GET, POST, PUT, DELETE, OPTIONS", // Add DELETE method
		"Access-Control-Allow-Headers": "Content-Type",
	  };
	  
	 
	  // Handle preflight request (CORS)
	  if (request.method === "OPTIONS") {
		return new Response(null, {
		  status: 204,
		  headers: corsHeaders,
		});
	  }
	  
	  // Handle product actions (purchasing, adding stock, updating stock)
	  if (productId) {
		try {
		  const productData = await env.PRODUCT_STOCK.get(`product_${productId}`);
  
		  if (!productData) {
			return new Response("Product not found", { status: 404, headers: corsHeaders });
		  }
  
		  const productJson = JSON.parse(productData);
  
		  if (productID) {
			const product = productJson.find((item: { ID: string }) => item.ID === productID);
  
			if (!product) {
			  return new Response("Product ID not found in JSON data", { status: 404, headers: corsHeaders });
			}

			if (action === "updatePrice" && newPrice) {
			  product.SalePrice = newPrice;
			  await env.PRODUCT_STOCK.put(`product_${productId}`, JSON.stringify(productJson));
			  return new Response(
				JSON.stringify({
				  message: `Sale price updated to ${newPrice}`,
				  salePrice: newPrice,
				}),
				{ headers: corsHeaders }
			  );
			}
			if (action === "updateFeature" && newFeature1 && newFeature2 && newFeature3) {
				product.Features1 = newFeature1;
				product.Features2 = newFeature2;
				product.Features3 = newFeature3;
				product.Features1label = newFeature1label;
				product.Features2label = newFeature2label;
				product.Features3label = newFeature3label;
				await env.PRODUCT_STOCK.put(`product_${productId}`, JSON.stringify(productJson));
				return new Response(
				  JSON.stringify({
					message: `Feature1 updated to ${newFeature1}`,
					Features1: newFeature1,
					Features2: newFeature2,
					Features3: newFeature3,
					Features1laberl: newFeature1label,
					Features2label: newFeature2label,
					Features3label: newFeature3label,
				  }),
				  { headers: corsHeaders }
				);
			  }
			  if (action === "updateSizeChart" && newSizeChart) {
				product.SizeChart = newSizeChart;
				await env.PRODUCT_STOCK.put(`product_${productId}`, JSON.stringify(productJson));
				return new Response(
				  JSON.stringify({
					message: `SizeChart updated to ${newSizeChart}`,
					SizeChart: newSizeChart,
				  }),
				  { headers: corsHeaders }
				);
			  }
			  if (action === "updateImage" && newImageURL) {
				  product.Images[Object.keys(product.Images)[0]] = newImageURL; // Update the first image
				  await env.PRODUCT_STOCK.put(`product_${productId}`, JSON.stringify(productJson));
				  return new Response(
					JSON.stringify({
						 message: "No image key found to update.",
						 Images: newImageURL,
					}),
					{ headers: corsHeaders }
				  );
		  }
			if (action === "addThumbnail" && color && newURL) {
				try {
				  const productData = await env.PRODUCT_STOCK.get(`product_${productId}`);
				  
				  if (!productData) {
					return new Response("Product not found", { status: 404, headers: corsHeaders });
				  }
				  
				  const productJson = JSON.parse(productData);
				  const product = productJson.find((item: { ID: string }) => item.ID === productID);
			  
				  if (!product) {
					return new Response("Product ID not found in JSON data", { status: 404, headers: corsHeaders });
				  }
			  
				  // Ensure the Thumbnail object exists
				  if (!product.Thumbnail) {
					product.Thumbnail = {};
				  }
			  
				  // Ensure the Thumbnail array for the color exists
				  if (!product.Thumbnail[color]) {
					product.Thumbnail[color] = [];
				  }
			  
				  // Append new URLs to the Thumbnail array for the specified color
				  const newURLs = newURL.split(",").map(url => url.trim());
				  product.Thumbnail[color].push(...newURLs);
			  
				  // Save the updated product data back to KV storage
				  await env.PRODUCT_STOCK.put(`product_${productId}`, JSON.stringify(productJson));
			  
				  return new Response(
					JSON.stringify({
					  message: `Thumbnails updated for color ${color}`,
					  updatedThumbnails: product.Thumbnail[color],
					}),
					{ headers: corsHeaders }
				  );
				} catch (error) {
				  console.error("Error updating thumbnails:", error);
				  return new Response("Internal Server Error", { status: 500, headers: corsHeaders });
				}
			  }
			  if (action === "updateThumbnail" && color && newURL) {
				// Check if the product already has a thumbnail array for the specified color
				if (product.Thumbnail && product.Thumbnail[color]) {
				  // Check if the index is valid; if not, add the new URL to the array
				  if (index >= product.Thumbnail[color].length) {
					product.Thumbnail[color].push(newURL);
				  } else {
					product.Thumbnail[color][index] = newURL; // Update thumbnail at the specific index
				  }
				} else {
				  // Initialize the Thumbnail entry for the color
				  product.Thumbnail[color] = [newURL];
				}
			  
				// Save the updated product to KV storage
				await env.PRODUCT_STOCK.put(`product_${productId}`, JSON.stringify(productJson));
			  
				return new Response(
				  JSON.stringify({
					message: `Thumbnail updated for ${color} color`,
					thumbnail: product.Thumbnail[color],
				  }),
				  { headers: corsHeaders }
				);
			  }
  
			if (color && size) {
			  if (product.Colors && product.Colors[color]) {
				const availableSizes = product.Colors[color];
  
				if (availableSizes[size] !== undefined) {
				  if (action === "purchase") {
					if (availableSizes[size] >= quantity) {
					  availableSizes[size] -= quantity;
					  product.Colors[color][size] = availableSizes[size];
					  await env.PRODUCT_STOCK.put(`product_${productId}`, JSON.stringify(productJson));
  
					  const response = {
						stock: availableSizes[size],
						color,
						size,
						message: `Stock updated after purchasing ${quantity} item(s)`,
					  };
  
					  return new Response(JSON.stringify(response), { headers: corsHeaders });
					} else {
					  return new Response("Not enough stock available", { status: 400, headers: corsHeaders });
					}
				  }
				
				  if (action === "updateStock") {
					if (quantity >= 0) {
					  availableSizes[size] = quantity;
					  product.Colors[color][size] = quantity;
					  await env.PRODUCT_STOCK.put(`product_${productId}`, JSON.stringify(productJson));
  
					  const response = {
						stock: quantity,
						color,
						size,
						message: `Stock updated to ${quantity} for ${size} size in ${color} color`,
					  };
  
					  return new Response(JSON.stringify(response), { headers: corsHeaders });
					} else {
					  return new Response("Invalid quantity", { status: 400, headers: corsHeaders });
					}
				  }
				  
  
				  if (action === "addStock") {
					availableSizes[size] += quantity;
					product.Colors[color][size] = availableSizes[size];
					await env.PRODUCT_STOCK.put(`product_${productId}`, JSON.stringify(productJson));
  
					const response = {
					  stock: availableSizes[size],
					  color,
					  size,
					  message: `Stock increased by ${quantity} item(s)`,
					};
  
					return new Response(JSON.stringify(response), { headers: corsHeaders });
				  }
  
				  return new Response("Invalid action", { status: 400, headers: corsHeaders });
				} else {
				  return new Response("Size not available in this color", { status: 404, headers: corsHeaders });
				}
			  } else {
				return new Response("Color not available for this product", { status: 404, headers: corsHeaders });
			  }
			}
  
			return new Response(JSON.stringify(product), { headers: corsHeaders });
		  } else {
			return new Response(JSON.stringify(productJson), { headers: corsHeaders });
		  }
		} catch (error) {
		  console.error("Error accessing KV:", error);
		  return new Response("Internal Server Error", { status: 500, headers: corsHeaders });
		}
	  }
	  
	  // Handle product addition
	  if (url.pathname === "/add-product" && request.method === "POST") {
		try {
		  const newProduct: Product = await request.json();
  
		  const key = "product_1"; // Key for storing products in KV
		  const existingProducts: Product[] = (await env.PRODUCT_STOCK.get(key, { type: "json" })) || [];
  
		  existingProducts.push(newProduct);
		  await env.PRODUCT_STOCK.put(key, JSON.stringify(existingProducts));
  
		  return new Response("Product added successfully", {
			status: 200,
			headers: corsHeaders,
		  });
		} catch (error) {
		  return new Response("Error processing the request", {
			status: 500,
			headers: corsHeaders,
		  });
		}
	  }
  
	  // Handle product deletion
	  if (url.pathname === "/delete-product" && request.method === "DELETE") {
		try {
		  // Parse the JSON body and assert its type
		  const requestBody = await request.json() as { productID: string }; // Assert the type as an object with productID
	  
		  const productID = requestBody.productID; // Get the productID from the body
	  
		  if (!productID) {
			return new Response("Product ID is required", { status: 400, headers: corsHeaders });
		  }
	  
		  const key = "product_1"; // The key used to store the products
	  
		  // Retrieve the product data using the key
		  const productData = await env.PRODUCT_STOCK.get(key);
	  
		  if (!productData) {
			return new Response("Product data not found", { status: 404, headers: corsHeaders });
		  }
	  
		  // Parse the product data and filter out the product by ID
		  const productJson = JSON.parse(productData);
		  const updatedProductList = productJson.filter((product: Product) => product.ID !== productID);
	  
		  // Update the product list in KV
		  await env.PRODUCT_STOCK.put(key, JSON.stringify(updatedProductList));
	  
		  return new Response("Product deleted successfully", {
			status: 200,
			headers: corsHeaders,
		  });
		} catch (error) {
		  return new Response("Error processing the request", { status: 500, headers: corsHeaders });
		}
	  }
	  
	  
	  if (url.pathname === "/banner" && request.method === "POST") {
		try {
		  // Define the expected structure of the body
		  interface BannerRequestBody {
			banner: string;
		  }
  
		  const body: BannerRequestBody = await request.json(); // Type assertion
		  if (body.banner && typeof body.banner === "string") {
			await env.PRODUCT_STOCK.put("banner", body.banner);
			return new Response("Banner updated successfully", { status: 200, headers: corsHeaders  });
		  } else {
			return new Response("Invalid banner data", { status: 400, headers: corsHeaders  });
		  }
		} catch (err) {
		  console.error("Error updating banner:", err);
		  return new Response("Error processing request", { status: 500, headers: corsHeaders  });
		}
	  }
	  if (url.pathname === "/bannerfetch" && request.method === "GET") {
		try {
		  // Fetch the banner URL from the KV store
		  const banner = await env.PRODUCT_STOCK.get("banner");
	  
		  if (banner) {
			return new Response(JSON.stringify({ banner }), {status: 200, headers: corsHeaders });
		  } else {
			return new Response("Banner not found", { status: 404, headers: corsHeaders  });
		  }
		} catch (error) {
		  console.error("Error fetching banner:", error);
		  return new Response("Error fetching banner", { status: 500, headers: corsHeaders  });
		}
	  }
	  if (url.pathname === "/credential" && request.method === "GET") {
		try {
		  // Fetch credentials from the KV store (assuming it's stored as JSON)
		  const credential = await env.PRODUCT_STOCK.get("credential", { type: "json" });
	  
		  // If no credential is found, send an empty array, otherwise, send the data
		  return new Response(JSON.stringify(credential || {}), { 
			headers: corsHeaders 
		  });
		} catch (error) {
		  // In case of any error, respond with a 500 error and a message
		  return new Response("Error fetching credential", { 
			status: 500, 
			headers: corsHeaders 
		  });
		}
	  }
	  if (url.pathname === "/swipebanner" && request.method === "GET") {
		try {
		  // Fetch credentials from the KV store (assuming it's stored as JSON)
		  const SwipableBanner = await env.PRODUCT_STOCK.get("SwipableBanner", { type: "json" });
	  
		  // If no credential is found, send an empty array, otherwise, send the data
		  return new Response(JSON.stringify(SwipableBanner || {}), { 
			headers: corsHeaders 
		  });
		} catch (error) {
		  // In case of any error, respond with a 500 error and a message
		  return new Response("Error fetching credential", { 
			status: 500, 
			headers: corsHeaders 
		  });
		}
	  }
   // Update Ads
   if (url.pathname === "/adsfetch" && request.method === "GET") {
	try {
	  const ads = await env.PRODUCT_STOCK.get("ads", { type: "json" });
	  return new Response(JSON.stringify(ads || []), { headers: corsHeaders });
	} catch (error) {
	  return new Response("Error fetching ads", { status: 500, headers: corsHeaders });
	}
  }
  	
   if (url.pathname === "/update-ads" && request.method === "POST") {
	try {
	  const body: AdsProduct = await request.json();
	  const { adsID, colorID, adsID1, colorID1 } = body;

	  if (!adsID || !colorID || !adsID1 || !colorID1) {
		return new Response("Missing required fields: adsID or colorID.", {
		  status: 400,
		  headers: corsHeaders,
		});
	  }

	  // Save updated ad in KV under the 'ads' key
	  await env.PRODUCT_STOCK.put("ads", JSON.stringify({ adsID, colorID, adsID1, colorID1 }));

	  return new Response(
		JSON.stringify({ message: "Ad updated successfully!" }),
		{ status: 200, headers: corsHeaders }
	  );
	} catch (error) {
	  return new Response("Error updating ad.", {
		status: 500,
		headers: corsHeaders,
	  });
	
	}
	
  }
  if (url.pathname === "/aboutusfetch" && request.method === "GET") {
  try {
    const aboutUs = await env.PRODUCT_STOCK.get("home");

    if (aboutUs) {
      return new Response(aboutUs, {
        status: 200,
        headers: { "Content-Type": "application/json", ...corsHeaders }
      });
    } else {
      return new Response("About Us data not found", {
        status: 404,
        headers: corsHeaders
      });
    }
  } catch (error) {
    console.error("Error fetching About Us:", error);
    return new Response("Error fetching About Us", {
      status: 500,
      headers: corsHeaders
    });
  }
}
if (url.pathname === "/aboutusupdate" && request.method === "PUT") {
  try {
    const body = await request.json();

    // Optional: validate body here
    if (!body || typeof body !== "object") {
      return new Response("Invalid JSON body", {
        status: 400,
        headers: corsHeaders
      });
    }

    await env.PRODUCT_STOCK.put("home", JSON.stringify(body));

    return new Response(JSON.stringify({ message: "About Us data updated successfully" }), {
      status: 200,
      headers: { "Content-Type": "application/json", ...corsHeaders }
    });
  } catch (error) {
    console.error("Error updating About Us:", error);
    return new Response("Error updating About Us", {
      status: 500,
      headers: corsHeaders
    });
  }
}

  
	  // If the request path doesn't match, return 404
	  return new Response("Not Found", {
		status: 404,
		headers: corsHeaders,
	  });
	},
  } satisfies ExportedHandler<Env>;
  