package com.example.upaay_user.Adapter

import android.view.LayoutInflater
import android.view.View
import android.view.ViewGroup
import android.widget.Button
import android.widget.ImageView
import android.widget.TextView
import androidx.cardview.widget.CardView
import androidx.recyclerview.widget.RecyclerView
import com.example.upaay_user.Models.SliderItem
import com.example.upaay_user.R

class SliderAdapter(private val items: List<SliderItem>) :
    RecyclerView.Adapter<SliderAdapter.SliderViewHolder>() {

    inner class SliderViewHolder(view: View) : RecyclerView.ViewHolder(view) {
        val cardView: CardView = view.findViewById(R.id.itemCardView)
        val firT: TextView = view.findViewById(R.id.firstTitleHeader)
        val secondT: TextView = view.findViewById(R.id.secndTitle)
        val threeT: TextView = view.findViewById(R.id.threeTitle)
        val btnAction: Button = view.findViewById(R.id.orderBtn)
        val imageView: ImageView = view.findViewById(R.id.ImageView)
    }

    override fun onCreateViewHolder(parent: ViewGroup, viewType: Int): SliderViewHolder {
        val view = LayoutInflater.from(parent.context)
            .inflate(R.layout.slider_item, parent, false)
        return SliderViewHolder(view)
    }

    override fun onBindViewHolder(holder: SliderViewHolder, position: Int) {
        val item = items[position]
        holder.cardView.setCardBackgroundColor(item.bgColor)
        holder.firT.text = item.titleOne
        holder.secondT.text = item.titleTwo
        holder.threeT.text = item.titleThree
        holder.btnAction.text = item.buttonText
        holder.imageView.setImageResource(item.imageRes)


    }

    override fun getItemCount(): Int = items.size
}
