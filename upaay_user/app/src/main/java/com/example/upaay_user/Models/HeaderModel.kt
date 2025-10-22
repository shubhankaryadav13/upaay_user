package com.example.upaay_user.Models

import android.media.Image
import androidx.annotation.DrawableRes

data class HeaderModel(
    @DrawableRes val imageRes: Int,
    val title: String? = null
)

data class GridItem(val imageRes: Int)
