package com.example.upaay_user.Adapter

import android.view.LayoutInflater
import android.view.View
import android.view.ViewGroup
import android.widget.Button
import android.widget.ImageView
import android.widget.LinearLayout
import android.widget.TextView
import androidx.recyclerview.widget.RecyclerView
import com.example.upaay_user.Models.HeaderModel
import com.example.upaay_user.R

class TopGRuAdapter(private val itemList: List<HeaderModel>, private val itemClick: (String) -> Unit) : RecyclerView.Adapter<TopGRuAdapter.MyViewHolder>() {

    inner class MyViewHolder(itemView: View) : RecyclerView.ViewHolder(itemView) {
        val name: TextView = itemView.findViewById(R.id.nameText)
        val birthday: TextView = itemView.findViewById(R.id.birthday)
//        val connect = itemView.findViewById(R.id.connectLayout) as LinearLayout
       // val image: ImageView = itemView.findViewById(R.id.profileView)
    }

    override fun onCreateViewHolder(parent: ViewGroup, viewType: Int): MyViewHolder {
        val view = LayoutInflater.from(parent.context).inflate(R.layout.top_details_item_layout, parent, false)
        return MyViewHolder(view)
    }

    override fun onBindViewHolder(holder: MyViewHolder, position: Int) {
        val item = itemList[position]
        holder.name.text = item.title
       // holder.image.setImageResource(item.imageRes)


        // Item click listener
        holder.itemView.setOnClickListener {
            itemClick(item.title.toString())
        }
    }

    override fun getItemCount(): Int = itemList.size
}
