package com.example.upaay_user.Activity

import android.content.res.ColorStateList
import android.os.Bundle
import android.view.ViewGroup
import androidx.activity.enableEdgeToEdge
import androidx.appcompat.app.AppCompatActivity
import androidx.core.content.ContextCompat
import androidx.core.view.ViewCompat
import androidx.core.view.WindowInsetsCompat
import androidx.recyclerview.widget.LinearLayoutManager
import com.example.upaay_user.Adapter.HeaderFirstAdapter
import com.example.upaay_user.Adapter.RelatedAstroAdapter
import com.example.upaay_user.Models.HeaderModel
import com.example.upaay_user.R
import com.example.upaay_user.databinding.ActivityAstroDetailsBinding
import com.google.android.material.chip.Chip

class AstroDetailsActivity : AppCompatActivity() {
    private lateinit var binding: ActivityAstroDetailsBinding

    override fun onCreate(savedInstanceState: Bundle?) {
        super.onCreate(savedInstanceState)
        binding = ActivityAstroDetailsBinding.inflate(layoutInflater)
        setContentView(binding.root)
        ViewCompat.setOnApplyWindowInsetsListener(findViewById(R.id.main)) { v, insets ->
            val systemBars = insets.getInsets(WindowInsetsCompat.Type.systemBars())
            v.setPadding(systemBars.left, systemBars.top, systemBars.right, systemBars.bottom)
            insets
        }
        binding.apply {
            val skills = listOf("Vedic", "love Astrology", "Prashna Chart", "Face Reading","Vedic Healing")
            skills.forEach { skill ->
                val chip = Chip(this@AstroDetailsActivity)
                chip.text = skill
                chip.setTextColor(ContextCompat.getColor(this@AstroDetailsActivity, R.color.black_70))
                chip.background = ContextCompat.getDrawable(this@AstroDetailsActivity, R.drawable.background_edit)
                chip.chipBackgroundColor = ColorStateList.valueOf(ContextCompat.getColor(this@AstroDetailsActivity, R.color.white))
                chip.isClickable = false
                chip.isCheckable = false
                chipGroupSkills.addView(chip)
            }


            val headerList = listOf(
                HeaderModel(R.drawable.guru,"Chat with Guruji"),
                HeaderModel(R.drawable.hh,"Daily Horsecope"),
                HeaderModel(R.drawable.tarot,"Tarot Reading"),
                HeaderModel(R.drawable.hh,"Numerology"),
                HeaderModel(R.drawable.hh,"Kundli Matching"),
            )

            val relatedAstroAdapter = RelatedAstroAdapter(headerList){

            }

            val layoutManager = LinearLayoutManager(this@AstroDetailsActivity, LinearLayoutManager.HORIZONTAL, false)
            relatedAstroRecyclerView.layoutManager = layoutManager
            val adapter = RelatedAstroAdapter(headerList){

            }
            relatedAstroRecyclerView.adapter = adapter
        }
    }
}