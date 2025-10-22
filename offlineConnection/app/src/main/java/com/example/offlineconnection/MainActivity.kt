package com.example.offlineconnection

import android.os.Bundle
import android.widget.*
import androidx.appcompat.app.AppCompatActivity
import androidx.recyclerview.widget.LinearLayoutManager
import androidx.recyclerview.widget.RecyclerView

import kotlinx.coroutines.*
import java.sql.Connection
import java.sql.DriverManager
import java.sql.ResultSet

class MainActivity : AppCompatActivity() {

    private lateinit var adapter: ResultAdapter
    private lateinit var txtError: TextView   // for showing error messages

    override fun onCreate(savedInstanceState: Bundle?) {
        super.onCreate(savedInstanceState)
        setContentView(R.layout.activity_main)

        val txtServer = findViewById<EditText>(R.id.txtServer)
        val txtDb = findViewById<EditText>(R.id.txtDb)
        val txtUser = findViewById<EditText>(R.id.txtUser)
        val txtPass = findViewById<EditText>(R.id.txtPass)
        val txtQuery = findViewById<EditText>(R.id.txtQuery)
        val btnRun = findViewById<Button>(R.id.btnRun)
        val recyclerView = findViewById<RecyclerView>(R.id.recyclerView)
        txtError = findViewById(R.id.errorMsg) // assume you added a TextView in XML

        adapter = ResultAdapter()
        recyclerView.layoutManager = LinearLayoutManager(this)
        recyclerView.adapter = adapter

        btnRun.setOnClickListener {
            val server = txtServer.text.toString()
            val db = txtDb.text.toString()
            val user = txtUser.text.toString()
            val pass = txtPass.text.toString()
            val query = txtQuery.text.toString()

            txtError.text = ""  // clear previous error

            GlobalScope.launch(Dispatchers.IO) {
                try {
                    val data = runQuery(server, db, user, pass, query)
                    withContext(Dispatchers.Main) {
                        adapter.updateData(data)
                    }
                } catch (e: Exception) {
                    withContext(Dispatchers.Main) {
                        txtError.text = "❌ Error: ${e.message}"
                    }
                }
            }
        }
    }

    private fun runQuery(server: String, db: String, user: String, pass: String, query: String): List<List<String>> {
        val result = mutableListOf<List<String>>()
        Class.forName("com.microsoft.sqlserver.jdbc.SQLServerDriver")
        val url = "jdbc:sqlserver://10.145.79.175:1433;databaseName=ROCAWMS;encrypt=false;"
        val vb = "jdbc:jtds:sqlserver://10.145.79.175/ROCAWMS;user=sa;password=12345;"

        val conn: Connection = DriverManager.getConnection(vb)

        val stmt = conn.createStatement()
        val rs: ResultSet = stmt.executeQuery(query)
        val cols = rs.metaData.columnCount

        // Add header row
        val headers = (1..cols).map { rs.metaData.getColumnName(it) }
        result.add(headers)

        // Add rows
        while (rs.next()) {
            val row = (1..cols).map { rs.getString(it) ?: "" }
            result.add(row)
        }

        rs.close()
        stmt.close()
        conn.close()
        return result
    }
}
