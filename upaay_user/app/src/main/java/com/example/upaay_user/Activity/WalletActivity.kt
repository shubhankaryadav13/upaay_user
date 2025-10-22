package com.example.upaay_user.Activity

import android.graphics.Color
import android.os.Bundle
import android.view.Gravity
import android.widget.Button
import android.widget.GridLayout
import androidx.activity.enableEdgeToEdge
import androidx.appcompat.app.AppCompatActivity
import androidx.core.view.ViewCompat
import androidx.core.view.WindowInsetsCompat
import androidx.recyclerview.widget.GridLayoutManager
import com.example.upaay_user.Adapter.AmountGridAdapter
import com.example.upaay_user.Adapter.GridAdapter
import com.example.upaay_user.Models.WalletAmountModel
import com.example.upaay_user.R
import com.example.upaay_user.databinding.ActivityWalletBinding

class WalletActivity : AppCompatActivity() {
    private lateinit var binding: ActivityWalletBinding
    private var selectedAmount: Int = 0
    private val amounts = listOf(10, 20, 30, 100, 500)
    private val items = mutableListOf<WalletAmountModel>()
    private val buttons = mutableListOf<Button>()

    override fun onCreate(savedInstanceState: Bundle?) {
        super.onCreate(savedInstanceState)
        binding = ActivityWalletBinding.inflate(layoutInflater)
        setContentView(binding.root)
        ViewCompat.setOnApplyWindowInsetsListener(findViewById(R.id.main)) { v, insets ->
            val systemBars = insets.getInsets(WindowInsetsCompat.Type.systemBars())
            v.setPadding(systemBars.left, systemBars.top, systemBars.right, systemBars.bottom)
            insets
        }
        binding.apply {
            val walletAmountModel = WalletAmountModel(1,100,"10% Extra",150)
            for (i in 1..9) items.add(walletAmountModel)



            val gridAdapter = AmountGridAdapter(this@WalletActivity, items)
            amountGridView.adapter = gridAdapter

            arrowBackWallet.setOnClickListener {
                onBackPressed()
            }

        }
    }

}