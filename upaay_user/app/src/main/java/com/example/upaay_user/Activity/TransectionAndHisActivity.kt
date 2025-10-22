package com.example.upaay_user.Activity

import android.content.Intent
import android.os.Bundle
import androidx.appcompat.app.AppCompatActivity
import androidx.core.view.ViewCompat
import androidx.core.view.WindowInsetsCompat
import com.example.upaay_user.Adapter.ViewPager
import com.example.upaay_user.Fragments.CallAndChatFragment
import com.example.upaay_user.Fragments.LogFragment
import com.example.upaay_user.Fragments.WalletFragment
import com.example.upaay_user.R
import com.example.upaay_user.databinding.ActivityTransectionAndHisBinding


class TransectionAndHisActivity : AppCompatActivity() {
    private lateinit var binding: ActivityTransectionAndHisBinding
    override fun onCreate(savedInstanceState: Bundle?) {
        super.onCreate(savedInstanceState)
        binding = ActivityTransectionAndHisBinding.inflate(layoutInflater)
        setContentView(binding.root)
        ViewCompat.setOnApplyWindowInsetsListener(findViewById(R.id.main)) { v, insets ->
            val systemBars = insets.getInsets(WindowInsetsCompat.Type.systemBars())
            v.setPadding(systemBars.left, systemBars.top, systemBars.right, systemBars.bottom)
            insets
        }

        binding.apply {

            val adapter = ViewPager(supportFragmentManager)
            adapter.addFragment(WalletFragment(),"Wallet")
            adapter.addFragment(CallAndChatFragment(),"Call & Chat")
            adapter.addFragment(LogFragment(),"Log")
            binding.hisViewPager.adapter = adapter
            binding.tabBarLayout.setupWithViewPager(binding.hisViewPager)

            walletLayout.setOnClickListener {
                startActivity(Intent(this@TransectionAndHisActivity, WalletActivity::class.java))
            }
        }
    }

}