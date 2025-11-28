const companies = [
  { id: 4, companyName: "Tokyo Traders", contactName: "Yoshi Nagase", contactTitle: "Marketing Manager", img: "https://picsum.photos/id/1011/300/180" },
  { id: 5, companyName: "Cooperativa de Quesos 'Las Cabras'", contactName: "Antonio del Valle Saavedra", contactTitle: "Export Administrator", img: "https://picsum.photos/id/1025/300/180" },
  { id: 6, companyName: "Mayumi's", contactName: "Mayumi Ohno", contactTitle: "Marketing Representative", img: "https://picsum.photos/id/1035/300/180" },
  { id: 7, companyName: "Pavlova Ltd.", contactName: "Ian Devling", contactTitle: "Marketing Manager", img: "https://picsum.photos/id/1040/300/180" },
  { id: 8, companyName: "Specialty Biscuits Ltd.", contactName: "Peter Wilson", contactTitle: "Sales Representative", img: "https://picsum.photos/id/1050/300/180" },
  { id: 9, companyName: "PB Knäckebröd AB", contactName: "Lars Peterson", contactTitle: "Sales Agent", img: "https://picsum.photos/id/1060/300/180" },
  { id: 10, companyName: "Refrescos Americanas LTDA", contactName: "Carlos Diaz", contactTitle: "Marketing Manager", img: "https://picsum.photos/id/1070/300/180" }
];

const container = document.getElementById('cards-container');

companies.forEach(company => {
  const col = document.createElement('div');
  col.className = 'col-12 col-sm-6 col-md-4';
  col.innerHTML = `
    <div class="card h-100 shadow-sm">
      <img src="${company.img}" class="card-img-top" alt="${company.companyName}" style="height:180px; object-fit:cover;">
      <div class="card-body">
        <h5 class="card-title">${company.companyName}</h5>
        <p class="card-text"><strong>Contact:</strong> ${company.contactName}</p>
        <p class="card-text"><strong>Title:</strong> ${company.contactTitle}</p>
      </div>
    </div>
  `;
  container.appendChild(col);
});
