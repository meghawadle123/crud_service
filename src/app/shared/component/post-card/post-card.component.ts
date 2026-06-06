import { Component, OnInit } from '@angular/core';
import { Ipost } from '../../models/post';
import { PostService } from '../../service/post.service';
import { MatDialog, MatDialogConfig } from '@angular/material/dialog';
import { GetconfirmComponent } from '../getconfirm/getconfirm.component';
import { SnackbarService } from '../../service/snackbar.service';

@Component({
  selector: 'app-post-card',
  templateUrl: './post-card.component.html',
  styleUrls: ['./post-card.component.scss']
})
export class PostCardComponent implements OnInit {
postsArr:Array<Ipost>=[];
  constructor(private _postService:PostService,
    private _matdialog:MatDialog,
    private _matsnackbar:SnackbarService
  ) { }

  ngOnInit(): void {
    this.fetchAllpost();
  }


fetchAllpost(){
  this._postService.fetchAllpost().subscribe({
    next:data=>{
      this.postsArr=data;
    }
  })
}

trackbyFun(index:number,post:Ipost){
  return post.id
}

onRemove(id:string){
  let config=new MatDialogConfig();
  config.width='350px';
  config.disableClose=true;
  config.data='Are you Sure? You want to remove it!!!';
 let confirm=this._matdialog.open(GetconfirmComponent,config);
 confirm.afterClosed().subscribe({
  next:data=>{
    if(data){
      this._postService.remove(data).subscribe({
        next:data=>{
          this._matsnackbar.OpenSnackbar(data.msg);
        },
        error:err=>{
          this._matsnackbar.OpenSnackbar(err.msg);
        }
      })
    }
  }
 })
}

onEdit(post:Ipost){
  this._postService.EditObjSub$.next(post);
}
}
