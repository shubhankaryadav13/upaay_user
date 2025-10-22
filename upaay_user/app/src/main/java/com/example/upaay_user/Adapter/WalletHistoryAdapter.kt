package com.example.upaay_user.Adapter

import android.content.Context
import android.view.LayoutInflater
import android.view.View
import android.view.ViewGroup
import android.widget.TextView
import androidx.core.content.ContextCompat
import androidx.recyclerview.widget.RecyclerView
import com.example.upaay_user.Models.WalletModel
import com.example.upaay_user.R

class WalletHistoryAdapter(private val context: Context, private val walletList: List<WalletModel>) : RecyclerView.Adapter<WalletHistoryAdapter.WalletViewHolder>() {

    inner class WalletViewHolder(itemView: View) : RecyclerView.ViewHolder(itemView) {
        val txtDate: TextView = itemView.findViewById(R.id.txtDate)
        val txtDescription: TextView = itemView.findViewById(R.id.txtDescription)
        val txtAmount: TextView = itemView.findViewById(R.id.txtAmount)
    }

    override fun onCreateViewHolder(parent: ViewGroup, viewType: Int): WalletViewHolder {
        val view = LayoutInflater.from(context).inflate(R.layout.item_wallet_history, parent, false)
        return WalletViewHolder(view)
    }

    override fun onBindViewHolder(holder: WalletViewHolder, position: Int) {
        val item = walletList[position]
        holder.txtDate.text = item.dateTime.toString()
        holder.txtDescription.text = item.Description

        // ✅ Set color and prefix based on type
        if (item.Type == "Credit") {
            holder.txtAmount.text = "+₹${item.amount}"
            holder.txtAmount.setTextColor(ContextCompat.getColor(context, R.color.green))
        } else {
            holder.txtAmount.text = "-₹${item.amount}"
            holder.txtAmount.setTextColor(ContextCompat.getColor(context, R.color.red))
        }
    }

    override fun getItemCount(): Int = walletList.size
}
