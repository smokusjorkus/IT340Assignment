import "./Shopping.css";
import CategoryCard from "../../Components/CategoryCard";
import { Fragment, useState } from "react";

export default function Shopping() {
  const categories = [
    { id: 1, Category: "phones", image: "Phones.jpg" },
    { id: 2, Category: "Womens Clothing", image: "WomensClothing.jpg" },
    { id: 3, Category: "Mens Clothing", image: "MensClothing.jpg" },
    { id: 4, Category: "jewelery", image: "Jewelry.jpg" },
    { id: 5, Category: "Gaming Controllers", image: "GamingControllers.jpg" },
  ];

  const listOfPhoneProducts = [
    { id: 1, name: "iPhone 14 Pro", price: 999, image: "iPhone14Pro.jpg" },
    {
      id: 2,
      name: "Samsung Galaxy S23",
      price: 899,
      image: "SamsungGalaxyS23.jpg",
    },
    { id: 3, name: "Google Pixel 7", price: 799, image: "GooglePixel7.jpg" },
    { id: 4, name: "OnePlus 11", price: 699, image: "OnePlus11.jpg" },
    {
      id: 5,
      name: "Sony Xperia 1 IV",
      price: 1199,
      image: "SonyXperia1IV.jpg",
    },
  ];

  const listOfWomensClothingProducts = [
    {
      id: 1,
      name: "Floral Summer Dress",
      price: 49.99,
      image: "FloralSummerDress.jpg",
    },
    {
      id: 2,
      name: "Casual Denim Jacket",
      price: 79.99,
      image: "CasualDenimJacket.jpg",
    },
    {
      id: 3,
      name: "Graphic Tee",
      price: 24.99,
      image: "GraphicTee.jpg",
    },
    { id: 4, name: "Maxi Skirt", price: 39.99, image: "MaxiSkirt.jpg" },
    {
      id: 5,
      name: "Leather Handbag",
      price: 129.99,
      image: "LeatherHandbag.jpg",
    },
  ];

  const listOfMenClothing = [
    { id: 1, name: "Casual T-Shirt", price: 19.99, image: "CasualTShirt.jpg" },
    {
      id: 2,
      name: "Slim Fit Jeans",
      price: 49.99,
      image: "SlimFitJeans.jpg",
    },
    {
      id: 3,
      name: "Hooded Sweatshirt",
      price: 39.99,
      image: "HoodedSweatshirt.jpg",
    },
    { id: 4, name: "Chino Pants", price: 44.99, image: "ChinoPants.jpg" },
    {
      id: 5,
      name: "Leather Jacket",
      price: 149.99,
      image: "LeatherJacket.jpg",
    },
  ];

  const listOfJewelery = [
    { id: 1, name: "Diamond Ring", price: 499.99, image: "DiamondRing.jpg" },
    { id: 2, name: "Gold Necklace", price: 299.99, image: "GoldNecklace.jpg" },
    {
      id: 3,
      name: "Silver Bracelet",
      price: 99.99,
      image: "SilverBracelet.jpg",
    },
    {
      id: 4,
      name: "Pearl Earrings",
      price: 199.99,
      image: "PearlEarrings.jpg",
    },
    {
      id: 5,
      name: "Platinum Cufflinks",
      price: 149.99,
      image: "PlatinumCufflinks.jpg",
    },
  ];

  const listOfGamingControllers = [
    {
      id: 1,
      name: "Xbox Wireless Controller",
      price: 59.99,
      image: "XboxWirelessController.jpg",
    },
    {
      id: 2,
      name: "PlayStation DualSense",
      price: 69.99,
      image: "PlayStationDualSense.jpg",
    },
    {
      id: 3,
      name: "Nintendo Switch Pro Controller",
      price: 69.99,
      image: "NintendoSwitchProController.jpg",
    },
    {
      id: 4,
      name: "Razer Wolverine V3",
      price: 159.99,
      image: "RazerWolverineV2.jpg",
    },
    { id: 5, name: "Logitech F310", price: 39.99, image: "LogitechF310.jpg" },
  ];

  const categoryList = categories.map((item) => (
    <CategoryCard category={item} />
  ));
  const [categoryCount, setCategoryCount] = useState(0);

  return (
    <Fragment>
      <nav
        style={{
          display: "flex",
          gap: "20px",
          alignItems: "center",
          justifyContent: "space-between",
          padding: "10px 20px",
          backgroundColor: "#ef0000ff",
          marginBottom: "50px",
        }}
      >
        <div>
          <a href="#">
            <img
              src="/nabuangna.png"
              alt="nabuangna"
              style={{ width: "100px", height: "100px" }}
            />
          </a>
        </div>
        <div>
          <h1>BootLeg Lazada</h1>
        </div>
        <div>
          <a href="#" style={{ textDecoration: "none", color: "white" }}>
            <h1>View Cart</h1>
          </a>
        </div>
      </nav>

      <h1
        style={{
          textAlign: "center",
          margin: "40px 0",
          color: "black",
          fontFamily: "'Archivo Black', sans-serif",
        }}
      >
        Shop by Category
      </h1>
      <div
        style={{
          display: "flex",
          alignItems: "center",
          gap: "20px",
          justifyContent: "center",
        }}
      >
        <CategoryCard category={categories[0]} />
        <CategoryCard category={categories[1]} />
        <CategoryCard category={categories[2]} />
        <CategoryCard category={categories[3]} />
        <CategoryCard category={categories[4]} />
      </div>
    </Fragment>
  );
}
