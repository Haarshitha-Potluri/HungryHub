package com.quickbite.quickbite.dto;

import java.util.List;
import com.quickbite.quickbite.model.MenuItem;

public class CategoryMenuDTO {

    private String categoryName;
    private List<MenuItem> items;

    public CategoryMenuDTO(){}

    public CategoryMenuDTO(String categoryName, List<MenuItem> items){
        this.categoryName = categoryName;
        this.items = items;
    }

    public String getCategoryName(){
        return categoryName;
    }

    public void setCategoryName(String categoryName){
        this.categoryName = categoryName;
    }

    public List<MenuItem> getItems(){
        return items;
    }

    public void setItems(List<MenuItem> items){
        this.items = items;
    }
}