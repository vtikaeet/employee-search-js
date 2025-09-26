let employees = [];

fetch('employees.json')
  .then(response => response.json())
  .then(data => employees = data);

function searchEmployee() {
  const query = document.getElementById('searchInput').value.toLowerCase();
  const resultDiv = document.getElementById('result');
  const found = employees.find(emp =>
    emp.name.toLowerCase().includes(query) || emp.id === query
  );

  if (found) {
    resultDiv.innerHTML = `
      <h3>Employee Found:</h3>
      <p><strong>ID:</strong> ${found.id}</p>
      <p><strong>Name:</strong> ${found.name}</p>
      <p><strong>Department:</strong> ${found.department}</p>
      <p><strong>Email:</strong> ${found.email}</p>
    `;
  } else {
    resultDiv.innerHTML = `<p>No employee found.</p>`;
  }
}
