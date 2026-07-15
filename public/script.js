fetch("/api/analytics/trends")
  .then(response => response.json())
  .then(result => {

    const data = result.data;

    // KPI Cards
    document.getElementById("totalDepartments").textContent = data.length;

    let totalCompliance = 0;
    let alerts = 0;

    data.forEach(item => {
      totalCompliance += item.compliance_score;

      if (item.compliance_score < 90) {
        alerts++;
      }
    });

    const average = (totalCompliance / data.length).toFixed(1);

    document.getElementById("averageCompliance").textContent = average + "%";
    document.getElementById("alerts").textContent = alerts;

    // Table
    const tableBody = document.getElementById("tableBody");

    data.forEach(item => {

      const row = `
        <tr>
          <td>${item.department}</td>
          <td>${item.compliance_score}%</td>
          <td>${item.trend_score}</td>
          <td class="${item.compliance_score >= 90 ? "good" : "bad"}">
            ${item.compliance_score >= 90 ? "Normal" : "Flagged"}
          </td>
        </tr>
      `;

      tableBody.innerHTML += row;

    });

    // Chart
    const ctx = document.getElementById("complianceChart");

    new Chart(ctx, {

      type: "bar",

      data: {

        labels: data.map(item => item.department),

        datasets: [{

          label: "Compliance Score",

          data: data.map(item => item.compliance_score)

        }]

      }

    });

  })
  .catch(error => {
    console.error(error);
  });