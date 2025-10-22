package com.example.upaay_user.Activity

import android.content.Intent
import android.graphics.Color
import android.os.Bundle
import android.os.Handler
import android.os.Looper
import androidx.appcompat.app.AppCompatActivity
import androidx.core.view.ViewCompat
import androidx.core.view.WindowInsetsCompat
import androidx.recyclerview.widget.LinearLayoutManager
import androidx.recyclerview.widget.LinearSnapHelper
import androidx.recyclerview.widget.PagerSnapHelper
import com.example.upaay_user.Adapter.GridAdapter
import com.example.upaay_user.Adapter.HeaderFirstAdapter
import com.example.upaay_user.Adapter.SliderAdapter
import com.example.upaay_user.Models.GridItem
import com.example.upaay_user.Models.HeaderModel
import com.example.upaay_user.Models.SliderItem
import com.example.upaay_user.R
import com.example.upaay_user.databinding.ActivityDashbordBinding

class DashbordActivity : AppCompatActivity() {

    private lateinit var binding: ActivityDashbordBinding
    private lateinit var sliderAdapter: SliderAdapter
    private val handler = Handler(Looper.getMainLooper())
    private var currentPage = 0

    override fun onCreate(savedInstanceState: Bundle?) {
        super.onCreate(savedInstanceState)
        binding = ActivityDashbordBinding.inflate(layoutInflater)
        setContentView(binding.root)

        // Safe padding for system bars
        ViewCompat.setOnApplyWindowInsetsListener(findViewById(R.id.main)) { v, insets ->
            val systemBars = insets.getInsets(WindowInsetsCompat.Type.systemBars())
            v.setPadding(systemBars.left, systemBars.top, systemBars.right, systemBars.bottom)
            insets
        }

        binding.apply {

            walletHisLayout.setOnClickListener {
                startActivity(Intent(this@DashbordActivity, TransectionAndHisActivity::class.java))
            }

            addWalletLayout.setOnClickListener {
                startActivity(Intent(this@DashbordActivity, WalletActivity::class.java))

            }

            menuIcon.setOnClickListener {
                drawerLayout.openDrawer(navigationView)
            }

            navigationView.setNavigationItemSelectedListener { menuItem ->
                when(menuItem.itemId) {
                    R.id.menu_home -> {
                        // Navigate to Home
                    }
                    R.id.menu_profile -> {
                        // Navigate to Profile
                    }
                    R.id.menu_settings -> {
                        // Navigate to Settings
                    }
                }
                drawerLayout.closeDrawer(navigationView)
                true
            }

            // GridView
            val items = List(20) { GridItem(R.drawable.aka) }
            val gridAdapter = GridAdapter(this@DashbordActivity, items.take(5))
            gridView.adapter = gridAdapter

            gridView.setOnItemClickListener { _, _, position, _ ->
                val clickedItem = items[position]
                val intent = Intent(this@DashbordActivity, AstroDetailsActivity::class.java)
                startActivity(intent)
                // Send data to detail activity
//                val intent = Intent(this, AstroDetailsActivity::class.java).apply {
//                    putExtra("imageResId", clickedItem.imageResId)
//                    putExtra("title", clickedItem.title)
//                    putExtra("description", clickedItem.description)
//                }
//                startActivity(intent)
            }


            viewAllTxt.setOnClickListener {
                startActivity(Intent(this@DashbordActivity, AstrologerListActivity::class.java))
            }

            val sliderItems = listOf(
                SliderItem("Your First Chat", "At ₹ 1", "Chat with Astrologer 5 mins", "Chat Now", R.drawable.chn, Color.parseColor("#FD9F83")),
                SliderItem("Premium Offer", "At ₹ 99", "Talk with Experts 15 mins", "Start Chat", R.drawable.chn, Color.parseColor("#4CAF50")),
                SliderItem("Exclusive Deal", "At ₹ 199", "Detailed Horoscope Reading", "Book Now", R.drawable.chn, Color.parseColor("#9C27B0"))
            )
            sliderAdapter = SliderAdapter(sliderItems)
            sliderRecyclerView.layoutManager = LinearLayoutManager(this@DashbordActivity, LinearLayoutManager.HORIZONTAL, false)
            sliderRecyclerView.adapter = sliderAdapter

            val startPosition = Int.MAX_VALUE / 2
            sliderRecyclerView.scrollToPosition(startPosition)

            val snapHelper = PagerSnapHelper()
            snapHelper.attachToRecyclerView(sliderRecyclerView)

            val headerList = listOf(
                HeaderModel(R.drawable.guru,"Chat with Guruji"),
                HeaderModel(R.drawable.hh,"Daily Horsecope"),
                HeaderModel(R.drawable.tarot,"Tarot Reading"),
                HeaderModel(R.drawable.hh,"Numerology"),
                HeaderModel(R.drawable.hh,"Kundli Matching"),
            )

            val layoutManager = LinearLayoutManager(this@DashbordActivity, LinearLayoutManager.HORIZONTAL, false)
            headerHirizentalRecyclerview.layoutManager = layoutManager
        val adapter = HeaderFirstAdapter(headerList){

        }
            headerHirizentalRecyclerview.adapter = adapter


        }



        autoSlide()

    }

    private fun autoSlide() {
        val runnable = object : Runnable {
            override fun run() {
                if (sliderAdapter.itemCount == 0) return
                currentPage = (currentPage + 1) % sliderAdapter.itemCount
                binding.sliderRecyclerView.smoothScrollToPosition(currentPage)
                handler.postDelayed(this, 10000)
            }
        }
        handler.post(runnable)
    }

    override fun onPause() {
        super.onPause()
        //handler.removeCallbacksAndMessages(null)
    }

    override fun onResume() {
        super.onResume()
       // if (sliderAdapter.itemCount > 0) startAutoSlide()
    }
}
