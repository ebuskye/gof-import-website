/* G.O.F SETTINGS. Edit this file in your hosting file manager. No rebuild needed. */
(function () {
  var u = function (id) { return "https://images.unsplash.com/" + id + "?fm=jpg&q=75&w=800&h=800&auto=format&fit=crop"; };
  window.GOF = {
    whatsapp: "2347076502461", // digits only
    email: "",               // your business email
    paystackKey: "",         // Paystack PUBLIC key (pk_test_... or pk_live_...)
    flutterwaveKey: "",      // Flutterwave PUBLIC key (FLWPUBK_...)
    paypalClientId: "",      // PayPal Client ID
    nairaPerDollar: 0,       // needed for PayPal: today's rate you want to charge at
    // Never put a SECRET key in this file. Everyone can read it.

    // SAMPLE products and prices: replace with your own.
    stores: {
      china: { name: "China Store", tagline: "Items we import from China.", products: [
        { id: "c-fan", name: "Standing Fan", cat: "Appliances", price: 25000, img: u("photo-1601084195907-44baaa49dabd"), options: ["Black", "White"] },
        { id: "c-chair", name: "Gaming Chair", cat: "Furniture", price: 80000, img: u("photo-1770194993269-2521ad916c23"), options: ["Red", "Black"] },
        { id: "c-table", name: "Centre Table", cat: "Furniture", price: 45000, img: u("photo-1631049552286-45e465b28965"), options: ["Black", "White"] },
        { id: "c-mattress", name: "Mattress", cat: "Furniture", price: 120000, img: u("photo-1759176171017-7bb69f6bbd1f"), options: ["3 by 6", "4 by 6", "6 by 6"] },
        { id: "c-pot", name: "Cooking Pot", cat: "Kitchen", price: 30000, img: u("flagged/photo-1571902241554-82ec31087fe3"), options: ["Medium", "Large"] },
        { id: "c-microwave", name: "Microwave Oven", cat: "Kitchen", price: 75000, img: u("photo-1585659722983-3a675dabf23d"), options: ["20 litres", "25 litres"] },
        { id: "c-desk", name: "Home Work Desk", cat: "Furniture", price: 35000, img: u("photo-1663524789638-a576264a7f53"), options: ["Brown", "Black"] },
        { id: "c-blender", name: "Blender", cat: "Kitchen", price: 22000, img: u("photo-1570222094114-d054a817e56b"), options: ["Standard"] }
      ] },
      nigeria: { name: "Nigeria Store", tagline: "Items sold from our Nigeria stock.", products: [
        { id: "n-tops", name: "Ladies Tops", cat: "Fashion", price: 8000, img: u("photo-1551488831-68b4d0c92c13"), options: ["Small", "Medium", "Large"] },
        { id: "n-sneakers", name: "Sneakers", cat: "Fashion", price: 28000, img: u("photo-1560769629-975ec94e6a86"), options: ["40", "41", "42", "43", "44"] },
        { id: "n-handbag", name: "Leather Handbag", cat: "Fashion", price: 24000, img: u("photo-1691480150204-66dd1eb77391"), options: ["Brown", "Black"] },
        { id: "n-watch", name: "Wristwatch", cat: "Accessories", price: 18000, img: u("photo-1524805444758-089113d48a6d"), options: ["Brown strap", "Black strap"] },
        { id: "n-headphones", name: "Wireless Headphones", cat: "Electronics", price: 20000, img: u("photo-1505740420928-5e560c06d30e"), options: ["Black", "White"] },
        { id: "n-backpack", name: "Backpack", cat: "Accessories", price: 16000, img: u("photo-1553062407-98eeb64c6a62"), options: ["Black", "Red"] },
        { id: "n-perfume", name: "Perfume", cat: "Beauty", price: 12000, img: u("photo-1761659760494-32b921a2449f"), options: ["For men", "For women"] }
      ] }
    }
  };
})();
