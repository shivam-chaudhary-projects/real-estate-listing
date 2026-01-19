const searchInput = document.getElementById("searchInput");
const sortFilter = document.getElementById("sortFilter");

let favorites = JSON.parse(localStorage.getItem("favorites")) || [];

const properties = [
  {
    title: "Luxury Apartment",
    location: "Mumbai",
    price: 12000000,
    image: "https://images.unsplash.com/photo-1560448204-e02f11c3d0e2",
    details: "3 BHK • Sea View • Parking"
  },
  {
    title: "Modern Villa",
    location: "Bangalore",
    price: 18000000,
    image: "https://images.unsplash.com/photo-1600585154340-be6161a56a0c",
    details: "4 BHK • Garden • Private Pool"
  },
  {
    title: "Affordable Flat",
    location: "Delhi",
    price: 4500000,
    image: "https://2.imimg.com/data2/OM/XL/MY-4408228/2bhk-affordable-flats.jpg",
    details: "2 BHK • Metro Nearby"
  },
  {
    title: "Premium Penthouse",
    location: "Mumbai",
    price: 25000000,
    image: "https://images.unsplash.com/photo-1605276374104-dee2a0ed3cd6",
    details: "5 BHK • City View • Terrace"
  },
  {
    title: "Cozy Studio Apartment",
    location: "Bangalore",
    price: 3500000,
    image: "https://images.unsplash.com/photo-1522708323590-d24dbb6b0267",
    details: "1 BHK • Fully Furnished"
  },
  {
    title: "Family Home",
    location: "Delhi",
    price: 8500000,
    image: "https://www.homeriver.com/images/blog/iStock-856794670-min.jpg",
    details: "3 BHK • Near Schools • Balcony"
  },
  {
    title: "Lake View Villa",
    location: "Bangalore",
    price: 22000000,
    image: "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c",
    details: "4 BHK • Lake Facing • Smart Home"
  },
  {
    title: "Compact City Flat",
    location: "Mumbai",
    price: 6000000,
    image: "https://images.unsplash.com/photo-1580587771525-78b9dba3b914",
    details: "1 BHK • Close to Office Hubs"
  },
  {
    title: "Independent House",
    location: "Delhi",
    price: 15000000,
    image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcR16lcRTri-pNdlseepzD4vSS3R8g-imFEA-g&s",
    details: "4 BHK • Parking • Corner Plot"
  },
  {
    title: "Ultra Luxury Residence",
    location: "Mumbai",
    price: 30000000,
    image: "https://mchi.net/wp-content/uploads/2025/01/ultra_luxury_homes.jpg",
    details: "6 BHK • Private Lift • Sea Facing"
  }
];


const container = document.getElementById("propertyContainer");
const locationFilter = document.getElementById("locationFilter");
const priceFilter = document.getElementById("priceFilter");

function displayProperties(list) {
  container.innerHTML = "";

  list.forEach((p, index) => {
    const isFav = favorites.includes(p.title);

    const card = document.createElement("div");
    card.className = "card";

    card.innerHTML = `
      <img src="${p.image}" alt="${p.title}">
      <div class="card-content">
        <span class="favorite ${isFav ? "active" : ""}" onclick="toggleFavorite('${p.title}')">♥</span>
        <h3>${p.title}</h3>
        <p class="price">₹${(p.price / 100000).toFixed(1)} L</p>
        <p>${p.location}</p>
        <button onclick="openModal(${index})">View Details</button>
      </div>
    `;

    container.appendChild(card);
  });
}


function filterProperties() {
  let filtered = [...properties];

  if (searchInput.value) {
    filtered = filtered.filter(p =>
      p.title.toLowerCase().includes(searchInput.value.toLowerCase())
    );
  }

  if (locationFilter.value) {
    filtered = filtered.filter(p => p.location === locationFilter.value);
  }

  if (priceFilter.value) {
    filtered = filtered.filter(p => p.price <= priceFilter.value);
  }

  if (sortFilter.value === "low") {
    filtered.sort((a, b) => a.price - b.price);
  }

  if (sortFilter.value === "high") {
    filtered.sort((a, b) => b.price - a.price);
  }

  displayProperties(filtered);
}

searchInput.addEventListener("input", filterProperties);
locationFilter.addEventListener("change", filterProperties);
priceFilter.addEventListener("change", filterProperties);
sortFilter.addEventListener("change", filterProperties);


locationFilter.addEventListener("change", filterProperties);
priceFilter.addEventListener("change", filterProperties);

// Initial Load
displayProperties(properties);
const modal = document.getElementById("propertyModal");

function openModal(index) {
  const p = properties[index];

  document.getElementById("modalImage").src = p.image;
  document.getElementById("modalTitle").innerText = p.title;
  document.getElementById("modalLocation").innerText = p.location;
  document.getElementById("modalPrice").innerText = `₹${p.price}`;
  document.getElementById("modalDetails").innerText = p.details;

  modal.style.display = "flex";
}

document.querySelector(".close").onclick = () => modal.style.display = "none";
window.onclick = e => {
  if (e.target === modal) modal.style.display = "none";
};
function toggleFavorite(title) {
  if (favorites.includes(title)) {
    favorites = favorites.filter(f => f !== title);
  } else {
    favorites.push(title);
  }

  localStorage.setItem("favorites", JSON.stringify(favorites));
  filterProperties();
}
