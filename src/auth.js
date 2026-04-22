
window.a1 = async function () {
  try {
    const res = await axios.post("http://localhost:3000/auth/login", { email: email.value, password: password.value });
    console.log("JWT Token:", res.data.token);
    localStorage.setItem("token", res.data.token);
    document.getElementById("message").innerText = "Login Successful";
    document.getElementById("message").classList.add("text-green-600");
    window.location.href = "home.html";
  }
  catch (err) {
    console.error(err.response?.data || err.message);
    document.getElementById("message").innerText = "Login Failed";
    document.getElementById("message").classList.add("text-red-600");
  }
}

window.a2 = function () {
  localStorage.removeItem("token");
  const email = document.getElementById("email");
  const password = document.getElementById("password");
  if (email) email.value = "";
  if (password) password.value = "";
  window.location.href = "index.html";
};

window.a3 = async function () {
  document.getElementById("popup").classList.remove("hidden");
};

window.read = async function () {
  try {
    const token = localStorage.getItem("token");
    const res = await axios.get(
      "http://localhost:3000/product",
      {
        headers: {
          Authorization: `Bearer ${token}`
        }
      }
    );

    const products = res.data;
    const tableBody = document.getElementById("tableBody");
    tableBody.innerHTML = "";

    products.forEach(product => {
      const tr = document.createElement("tr");

      tr.innerHTML = `
        <td class="border p-2">${product.id}</td>
        <td class="border p-2">${product.name}</td>
        <td class="border p-2">${product.price}</td>
        <td class="border p-2">
          <input type="checkbox" value="${product.id}" />
        </td>
      `;

      tableBody.appendChild(tr);
    });

  } catch (err) {
    console.error(err.response?.data || err.message);
  }
};



window.createProduct = async function () {
  try {

    const token = localStorage.getItem("token");
    const nameInput = document.getElementById("pname");
    const priceInput = document.getElementById("price");
    const name = nameInput.value;
    const price = priceInput.value;

    const res = await axios.post(
      "http://localhost:3000/product",
      {
        name: name,
        price: Number(price)
      },
      {
        headers: {
          Authorization: `Bearer ${token}`
        }
      }
    );
    const product = res.data;
    const tr = document.createElement("tr");

    tr.innerHTML = `
      <td class="border p-2">${product.id}</td>
      <td class="border p-2">${product.name}</td>
      <td class="border p-2">${product.price}</td>
      <td class="border p-2">
      <input type="checkbox" value="${product.id}" />
      </td>
    `;

    document.getElementById("tableBody").appendChild(tr);
    document.getElementById("popup").classList.add("hidden");
    nameInput.value = "";
    priceInput.value = "";

  } catch (err) {
    console.error(err.response?.data || err.message);

    document.getElementById("message").innerText = "Error creating product";
    document.getElementById("message").classList.add("text-red-600");
  }
}

window.closePopup = function () {
  const popups = document.querySelectorAll(".popup");
  popups.forEach(p => p.classList.add("hidden"));
};


window.a4 = async function () {
  try {
    const token = localStorage.getItem("token");
    const checked = document.querySelectorAll('input[type="checkbox"]:checked');
    if (checked.length === 0) {
      alert("Please select at least one product");
      return;
    }

    for (let cb of checked) {
      const id = cb.value;


      await axios.delete(`http://localhost:3000/product/${id}`, {
        headers: {
          Authorization: `Bearer ${token}`
        }
      });


      cb.closest("tr").remove();
    }

    alert("Deleted successfully");

  } catch (err) {
    console.error(err.response?.data || err.message);
  }
};

window.a5 = function () {
  const checked = document.querySelectorAll('input[type="checkbox"]:checked');

  if (checked.length === 0) {
    alert("Please select at least one product");
    return;
  }

  document.getElementById("popup1").classList.remove("hidden");
};


window.update = async function () {
  try {
    const token = localStorage.getItem("token");
    const nameInput = document.getElementById("pname1");
    const priceInput = document.getElementById("price1");
    const name = nameInput.value;
    const price = priceInput.value;
    const checked = document.querySelectorAll('input[type="checkbox"]:checked');
    const id = checked[0].value;
    await axios.put(
      `http://localhost:3000/product/${id}`,
      {
        name: name,
        price: Number(price)
      },
      {
        headers: {
          Authorization: `Bearer ${token}`
        }
      }
    );

    nameInput.value = "";
    priceInput.value = "";
    closePopup();
    const row = checked[0].closest("tr");
    row.children[1].innerText = name;
    row.children[2].innerText = price;

  } catch (err) {
    console.error(err.response?.data || err.message);
    document.getElementById("message1").innerText = "Update failed ";
  }
};