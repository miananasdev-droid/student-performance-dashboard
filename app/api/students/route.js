import { NextResponse } from "next/server";
import sqlite3 from "sqlite3";

function openDB() {
  return new Promise((resolve, reject) => {
    const db = new sqlite3.Database(
      "./data/students.db",
      (err) => {
        if (err) reject(err);
        else resolve(db);
      }
    );
  });
}

export async function GET(request) {
  const { searchParams } = new URL(request.url);
  const nameFilter = searchParams.get("name") || "";

  let db;
  try {
    db = await openDB();

    let query = "SELECT * FROM students";
    let params = [];

    if (nameFilter) {
      query += " WHERE name LIKE ?";
      params = ["%" + nameFilter + "%"];
    }

    const rows = await new Promise((resolve, reject) => {
      db.all(query, params, (err, rows) => {
        if (err) reject(err);
        else resolve(rows);
      });
    });

    return NextResponse.json({ students: rows }, {
      headers: { "Content-Type": "application/json" },
    });
  } catch (err) {
    return NextResponse.json(
      { error: err.message },
      { status: 500, headers: { "Content-Type": "application/json" } }
    );
  } finally {
    if (db) {
      db.close();
    }
  }
}