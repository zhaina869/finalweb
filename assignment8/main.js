$(function(){

  // HOME — Popular Desserts
  const dishes = [
    { title: "Strawberry Cream Cake", img:"Strawberry Cream Cake.jpg", price:"6000tg" },
    { title: "French Macarons", img:"макаруны.jpg", price:"3000tg" },
    { title: "Chocolate Tart", img:"Chocolate Tart.jpg", price:"1500tg" }
  ];

  if ($('#dishList').length){
    dishes.forEach(d => {
      $('#dishList').append(`
        <div class="col-md-4 mb-4">
          <div class="pastel-box shadow-sm p-3 project-card">
            <img src="${d.img}" class="gallery-img mb-3">
            <h5>${d.title}</h5>
            <p class="text-muted">${d.price}</p>
          </div>
        </div>
      `);
    });

    $('.project-card').hide().each(function(i){
      $(this).delay(i*200).fadeIn(500);
    });
  }

$(function(){

  // MENU DATA — Vizavi style pastries
  const menu = [
    {
      title:"Butter Croissant",
      img:"Butter Croissant.jpg",
      price:"1200tg",
      recipe:"Classic French croissant made with layered butter dough, folded 27 times for a flaky texture."
    },
    {
      title:"Almond Croissant",
      img:"Almond Croissant.jpg",
      price:"1500tg",
      recipe:"Filled with almond cream, covered in sliced almonds, and baked until golden."
    },
    {
      title:"Chocolate Croissant",
      img:"Chocolate Croissant.jpg",
      price:"1600tg",
      recipe:"Rich dark chocolate rolled into buttery croissant dough."
    },
    {
      title:"French Macarons",
      img:"макаруны.jpg",
      price:"3000tg",
      recipe:"Made with almond flour, egg whites, and filled with ganache or buttercream."
    },
    {
      title:"Éclair Vanilla",
      img:"эклеры.jpg",
      price:"2500tg",
      recipe:"Choux pastry filled with vanilla custard and topped with white chocolate glaze."
    },
    {
      title:"Éclair Chocolate",
      img:"Éclair Chocolate.jpg",
      price:"3000tg",
      recipe:"Choux pastry filled with chocolate cream and topped with dark chocolate glaze."
    },
    {
      title:"Raspberry Cheesecake",
      img:"Raspberry Cheesecake.jpg",
      price:"7000tg",
      recipe:"Cream cheese filling baked on a crunchy biscuit base with raspberry sauce."
    },
    {
      title:"Tiramisu Cup",
      img:"Tiramisu Cup.jpg",
      price:"1500tg",
      recipe:"Mascarpone cream layered with coffee-soaked biscuits and cocoa powder."
    },
    {
      title:"Chocolate Mousse Cake",
      img:"Chocolate Mousse Cake.jpg",
      price:"5500tg",
      recipe:"Light chocolate mousse on a thin biscuit base, covered in mirror glaze."
    },
    {
      title:"Red Velvet Cake",
      img:"Red Velvet Cake.jpg",
      price:"8000tg",
      recipe:"Soft red biscuit layered with creamy mascarpone frosting."
    },
    {
      title:"Brownie",
      img:"брауни.jpg",
      price:"1500tg",
      recipe:"Dark chocolate brownie with a fudgy center and crispy edges."
    },
    {
      title:"Vanilla Cupcake",
      img:"капкейки.jpg",
      price:"750tg",
      recipe:"Moist vanilla sponge topped with whipped buttercream frosting."
    }
  ];

  // RENDER MENU
  if ($('#menuList').length){
    menu.forEach((m, i) => {
      $('#menuList').append(`
        <div class="col-md-4">
          <div class="pastel-box p-3 shadow-sm service-card">
            <img src="${m.img}" class="gallery-img mb-3">
            <h5>${m.title}</h5>
            <p class="text-muted">${m.price}</p>
            <button class="btn pastel-btn-sm mt-2 read-dish" data-id="${i}">
              Details
            </button>
          </div>
        </div>
      `);
    });

    // SHOW MODAL WITH FULL RECIPE
    $('.read-dish').click(function(){
      let d = menu[$(this).data('id')];

      $('#modalImg').attr('src', d.img);
      $('#modalTitle').text(d.title);
      $('#modalPrice').text(d.price);
      $('#modalRecipe').text(d.recipe);

      $('#dishModal').modal('show');
    });
  }

});


 // SPECIAL OFFERS PAGE
const offers = [
  {
    title:"Croissant + Latte Combo",
    img:"combo1.jpeg",
    discount:"3000tg (instead of 4500tg)",
    desc:"Fresh butter croissant paired with a large latte. Perfect for breakfast!"
  },
  {
    title:"Macaron Gift Box -20%",
    img:"макаруны.jpg",
    discount:"20% OFF",
    desc:"A box of 12 French macarons with assorted flavors. Limited seasonal offer."
  },
  {
    title:"Cheesecake Slice 2+1 Free",
    img:"Raspberry Cheesecake.jpg",
    discount:"Buy 2 Get 1 FREE",
    desc:"Choose any cheesecake slice and get the third one for free."
  },
  {
    title:"Cupcake Party Pack",
    img:"капкейки.jpg",
    discount:"3900tg for 6 cupcakes",
    desc:"Mix of vanilla, chocolate, and raspberry cupcakes for celebrations."
  },
  {
    title:"Tiramisu Weekend Deal",
    img:"Tiramisu Cup.jpg",
    discount:"1000tg only on weekends",
    desc:"Classic tiramisu cup available at a special price every Saturday & Sunday."
  }
];

if ($('#offersList').length){
  offers.forEach((o, i) => {
    $('#offersList').append(`
      <div class="col-md-4">
        <div class="pastel-box p-3 shadow-sm service-card">
          <img src="${o.img}" class="gallery-img mb-3">
          <h5 class="fw-bold">${o.title}</h5>
          <p class="text-muted">${o.discount}</p>
          <button class="btn pastel-btn-sm read-offer mt-2" data-id="${i}">
            View Offer
          </button>
        </div>
      </div>
    `);
  });

  $('.read-offer').click(function(){
    let o = offers[$(this).data('id')];

    $('#offerImg').attr('src', o.img);
    $('#offerTitle').text(o.title);
    $('#offerDiscount').text(o.discount);
    $('#offerDesc').text(o.desc);

    $('#offerModal').modal('show');
  });
}


 // DELIVERY FORM
$('#deliveryForm').submit(function(e){
  e.preventDefault();

  let name = $('#name').val().trim();
  let phone = $('#phone').val().replace(/\D/g,"").trim();
  let address = $('#address').val().trim();
  let time = $('#time').val();
  let order = $('#order').val().trim();

  if(!name || !phone || !address || !time || !order){
    $('#deliveryResult').html(`<div class="alert alert-danger">Please fill all fields.</div>`);
    return;
  }

  $('#deliveryResult').html(`<div class="alert alert-success">Your delivery order has been submitted!</div>`);
  $('#deliveryForm')[0].reset();
});


});
