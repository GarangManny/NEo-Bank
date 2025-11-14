import React from "react";
import Plot from "react-plotly.js";

function BarGraph({ duration, type, Transanctions }) {
  const result = { data: [] };

  // Annual
  if (duration === "Annualy") {
    const months = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
    const income = Array(12).fill(0);
    const expense = Array(12).fill(0);

    Transanctions.forEach((t) => {
      const month = parseInt(t.date.substring(6, 8)) - 1;
      if (month >= 0 && month <= 11) {
        if (t.isCredited) income[month] += parseInt(t.amount);
        else expense[month] += parseInt(t.amount);
      }
    });

    result.data = [
      { x: months, y: income, name: "Income", type },
      { x: months, y: expense, name: "Expense", type },
    ];
  }

  // Weekly
  else if (duration === "Weekly") {
    let week = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];
    const date = new Date();
    const todayIdx = date.getDay();

    const today = new Date(date.toDateString());
    const income = Array(7).fill(0);
    const expense = Array(7).fill(0);

    Transanctions.forEach((t) => {
      const tr = new Date(t.date);
      const diff = (today - tr) / (1000 * 3600 * 24);

      if (diff < 7 && diff >= 0) {
        if (t.isCredited) income[tr.getDay()] += parseInt(t.amount);
        else expense[tr.getDay()] += parseInt(t.amount);
      }
    });

    // Reorder to start from today
    for (let i = 0; i < 6 - todayIdx; i++) {
      week.unshift(week.pop());
      income.unshift(income.pop());
      expense.unshift(expense.pop());
    }

    result.data = [
      { x: week, y: income, name: "Income", type },
      { x: week, y: expense, name: "Expense", type },
    ];
  }

  // Monthly
  else if (duration === "Monthly") {
    const date = new Date();
    const today = date.getDate();

    const labels = [...Array(today).keys()].map((i) => i + 1);
    const income = Array(today).fill(0);
    const expense = Array(today).fill(0);

    const todayObj = new Date(date.toDateString());

    Transanctions.forEach((t) => {
      const tr = new Date(t.date);
      let diff = (todayObj - tr) / (1000 * 3600 * 24) + 1;

      if (diff <= today && diff > 0) {
        const idx = today - diff;
        if (t.isCredited) income[idx] += parseInt(t.amount);
        else expense[idx] += parseInt(t.amount);
      }
    });

    result.data = [
      { x: labels, y: income, name: "Income", type },
      { x: labels, y: expense, name: "Expense", type },
    ];
  }

  return (
    <Plot
      data={result.data}
      layout={{
        height: 400,
        margin: { l: 40, r: 20, t: 30, b: 40 },
        legend: { orientation: "h" },
        autosize: true,
      }}
      style={{ width: "100%", maxWidth: "980px" }}
      config={{ responsive: true }}
    />
  );
}

export default BarGraph;
