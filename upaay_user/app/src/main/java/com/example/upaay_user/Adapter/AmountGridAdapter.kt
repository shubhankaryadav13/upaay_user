package com.example.upaay_user.Adapter

import android.content.Context
import android.view.LayoutInflater
import android.view.View
import android.view.ViewGroup
import android.widget.BaseAdapter
import android.widget.TextView
import com.example.upaay_user.Models.GridItem
import com.example.upaay_user.Models.WalletAmountModel
import com.example.upaay_user.R

class AmountGridAdapter(
    private val context: Context,
    private val items: List<WalletAmountModel>
) : BaseAdapter() {

    override fun getCount(): Int = items.size
    override fun getItem(position: Int): Any = items[position]
    override fun getItemId(position: Int): Long = position.toLong()

    override fun getView(position: Int, convertView: View?, parent: ViewGroup?): View {
        val view: View
        val holder: ViewHolder

        if (convertView == null) {
            view = LayoutInflater.from(context).inflate(R.layout.amount_layout, parent, false)
            holder = ViewHolder(view.findViewById(R.id.finalAmountTxt))
            view.tag = holder
        } else {
            view = convertView
            holder = view.tag as ViewHolder
        }

        val item = items[position]
        holder.amountTxt.text = "₹ "+item.amount.toString()

        return view
    }

    private data class ViewHolder(val amountTxt: TextView)
}
