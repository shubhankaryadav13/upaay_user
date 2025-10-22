package com.example.upaay_user.Adapter

import android.content.Context
import android.view.LayoutInflater
import android.view.View
import android.view.ViewGroup
import android.widget.BaseAdapter
import android.widget.ImageView
import android.widget.TextView
import com.example.upaay_user.Models.GridItem
import com.example.upaay_user.R

class GridAdapter(
    private val context: Context,
    private val items: List<GridItem>) : BaseAdapter() {

    override fun getCount(): Int = items.size
    override fun getItem(position: Int): Any = items[position]
    override fun getItemId(position: Int): Long = position.toLong()

    override fun getView(position: Int, convertView: View?, parent: ViewGroup?): View {
        val view = convertView ?: LayoutInflater.from(context).inflate(R.layout.top_details_item_layout, parent, false)
        val imageView = view.findViewById<ImageView>(R.id.profileImage)
//        imageView.animate()
//            .scaleX(1.5f)
//            .scaleY(1.5f)
//            .setDuration(300) // 300 ms
//            .start()

        val item = items[position]
       // imageView.setImageResource(item.imageRes)

        return view
    }
}
