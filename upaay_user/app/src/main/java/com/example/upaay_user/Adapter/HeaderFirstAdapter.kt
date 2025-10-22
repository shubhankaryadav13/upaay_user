package com.example.upaay_user.Adapter

import android.view.LayoutInflater
import android.view.View
import android.view.ViewGroup
import android.widget.ImageView
import android.widget.TextView
import androidx.recyclerview.widget.RecyclerView
import com.example.upaay_user.Models.HeaderModel
import com.example.upaay_user.R

class HeaderFirstAdapter(private val itemList: List<HeaderModel>, private val itemClick: (String) -> Unit) : RecyclerView.Adapter<HeaderFirstAdapter.MyViewHolder>() {

    inner class MyViewHolder(itemView: View) : RecyclerView.ViewHolder(itemView) {
        val tvItem: TextView = itemView.findViewById(R.id.textTextView)
        val image: ImageView = itemView.findViewById(R.id.gifImageView)
    }

    override fun onCreateViewHolder(parent: ViewGroup, viewType: Int): MyViewHolder {
        val view = LayoutInflater.from(parent.context).inflate(R.layout.list_item, parent, false)
        return MyViewHolder(view)
    }

    override fun onBindViewHolder(holder: MyViewHolder, position: Int) {
        val item = itemList[position]
        holder.tvItem.text = item.title
        holder.image.setImageResource(item.imageRes)

        // Item click listener
        holder.itemView.setOnClickListener {
            itemClick(item.title.toString())
        }
    }

    override fun getItemCount(): Int = itemList.size
}
