package com.example.upaay_user.Activity

import android.content.Intent
import android.os.Bundle
import android.widget.AdapterView
import androidx.activity.enableEdgeToEdge
import androidx.appcompat.app.AppCompatActivity
import androidx.core.view.ViewCompat
import androidx.core.view.WindowInsetsCompat
import com.example.upaay_user.Adapter.GridAdapter
import com.example.upaay_user.Models.GridItem
import com.example.upaay_user.R
import com.example.upaay_user.databinding.ActivityAstrologerListBinding

class AstrologerListActivity : AppCompatActivity() {
    private lateinit var binding: ActivityAstrologerListBinding
    override fun onCreate(savedInstanceState: Bundle?) {
        super.onCreate(savedInstanceState)
        binding = ActivityAstrologerListBinding.inflate(layoutInflater)
        setContentView(binding.root)
        ViewCompat.setOnApplyWindowInsetsListener(findViewById(R.id.main)) { v, insets ->
            val systemBars = insets.getInsets(WindowInsetsCompat.Type.systemBars())
            v.setPadding(systemBars.left, systemBars.top, systemBars.right, systemBars.bottom)
            insets
        }

        binding.apply {

            arrowBack.setOnClickListener {
                onBackPressed()
            }

            val items = List(20) { GridItem(R.drawable.aka) }
            val gridAdapter = GridAdapter(this@AstrologerListActivity, items)
            allGridView.adapter = gridAdapter

            allGridView.onItemClickListener =
                AdapterView.OnItemClickListener { _, _, position, _ ->
//                    val item = displayedItems[position]
//                    val intent = Intent(this, DetailActivity::class.java)
//                    intent.putExtra("title", item.title)
//                    intent.putExtra("imageRes", item.imageRes)
//                    startActivity(intent)
                }
        }
    }
}