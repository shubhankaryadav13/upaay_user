package com.example.upaay_user.Fragments

import android.os.Bundle
import androidx.fragment.app.Fragment
import android.view.LayoutInflater
import android.view.View
import android.view.ViewGroup
import androidx.recyclerview.widget.LinearLayoutManager
import com.example.upaay_user.Adapter.WalletHistoryAdapter
import com.example.upaay_user.Models.WalletModel
import com.example.upaay_user.R
import com.example.upaay_user.databinding.FragmentWalletBinding


class WalletFragment : Fragment() {
    private lateinit var binding: FragmentWalletBinding
    override fun onCreate(savedInstanceState: Bundle?) {
        super.onCreate(savedInstanceState)

    }

    override fun onCreateView(
        inflater: LayoutInflater, container: ViewGroup?,
        savedInstanceState: Bundle?
    ): View? {
        // Inflate the layout for this fragment
        binding = FragmentWalletBinding.inflate(inflater, container, false)
        val view = binding.root

        binding.apply {

            val walletModel = listOf(
                WalletModel(1,10.90,"08 Oct 2025:11:50:22","AGVFR34554455RKG","Credit","Cashback"),
                WalletModel(2,155.90,"08 Oct 2025:11:50:32","A555FR345555RKG","Credit","Recharge"),
                WalletModel(3,10.90,"05 Oct 2055:15:50:32","AGVFR345555RKG","Debit","Cashback"),
                WalletModel(4,10.90,"08 Oct 2025:11:40:22","AGVF456565555RKG","Credit","Cashback"),
                WalletModel(5,122.0,"04 Oct 2025:11:60:62","AGVFR332FFF555RKG","Debit","Recharge"),
                WalletModel(6,159.90,"08 Oct 2025:11:50:22","AGVFR3455FGGRKG","Debit","Recharge"),
            )
                val adapter = WalletHistoryAdapter(requireActivity(),walletModel)
                walletHistRecyclerView.layoutManager = LinearLayoutManager(requireActivity(), LinearLayoutManager.VERTICAL,false)
                walletHistRecyclerView.adapter = adapter
        }

        return view
    }


}