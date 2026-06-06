import { Component, EventEmitter, OnInit, Output, ViewChild } from '@angular/core';
import { NgForm } from '@angular/forms';
import { Ipost } from '../../models/post';
import { PostService } from '../../service/post.service';
import { SnackbarService } from '../../service/snackbar.service';

@Component({
  selector: 'app-post-form',
  templateUrl: './post-form.component.html',
  styleUrls: ['./post-form.component.scss']
})
export class PostFormComponent implements OnInit {
IsinEditMode:boolean=false;
EditObj!:Ipost;
@ViewChild('postForm')postForm!:NgForm;

@Output() EmitAddPost:EventEmitter<Ipost>=new EventEmitter<Ipost>();
  constructor(private _postService:PostService,
    private _matsnackbar:SnackbarService
  ) { }

  ngOnInit(): void {
   this.onEdit()
  }

  onPostAdd(){
    if(this.postForm.valid){
      let newobj:Ipost={
        ...this.postForm.value,
        id:Date.now().toString()
      }
      this.postForm.reset();
      this._postService.createPost(newobj).subscribe({
        next:data=>{
          this._matsnackbar.OpenSnackbar(data.msg)
        },
        error:err=>{
          this._matsnackbar.OpenSnackbar(err.msg)
        }
      })
    }
  }

  onEdit(){
    this._postService.EditObjSub$.subscribe({
      next:data=>{
        this.EditObj=data;
        this.IsinEditMode=true;
        this.postForm.form.patchValue(data);
      }
    })
  }

  onUpdate(){
    if(this.postForm.valid){
      let updated_obj:Ipost={
        ...this.postForm.value,
        id:this.EditObj.id
      }
      this.IsinEditMode=false;
      this.postForm.reset();
      this._postService.Onupdate(updated_obj).subscribe({
        next:data=>{
          this._matsnackbar.OpenSnackbar(data.msg);
        },
        error:err=>{
          this._matsnackbar.OpenSnackbar(err.msg);
        }
      })
    }
  }
}
