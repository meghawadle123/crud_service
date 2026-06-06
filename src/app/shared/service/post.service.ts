import { Injectable } from '@angular/core';
import { Ipost, IresPost } from '../models/post';
import { Observable, of, Subject } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class PostService {

  constructor() { }

 postArr:Array<Ipost> = [
  {
    id: 'P101',
    title: 'Introduction to Angular',
    body: 'Angular is a popular front-end framework developed by Google.'
  },
  {
    id: 'P102',
    title: 'Understanding Components',
    body: 'Components are the building blocks of an Angular application.'
  },
  {
    id: 'P103',
    title: 'What is Data Binding?',
    body: 'Data binding is used to synchronize data between the component and the view.'
  },
  {
    id: 'P104',
    title: 'Angular Directives',
    body: 'Directives help you add behavior to elements in the DOM.'
  },
  {
    id: 'P105',
    title: 'Reactive Forms',
    body: 'Reactive forms provide a model-driven approach to form handling.'
  }
];

EditObjSub$:Subject<Ipost>=new Subject<Ipost>();

fetchAllpost():Observable<Ipost[]>{
  return of(this.postArr)
}

createPost(post:Ipost):Observable<IresPost>{
  this.postArr.push(post);
  let res={
    msg:'The post is Added Successfully',
    data:post
  }
  return of(res);
}

remove(id:string):Observable<IresPost>{
  let getindex=this.postArr.findIndex(t=>t.id===id);
 let removeItem= this.postArr.splice(getindex,1);
  let res={
    msg:'The post is removed Succesfully',
    data:removeItem[0]
  }
  return of(res);
}

Onupdate(post:Ipost):Observable<IresPost>{
  let getindex=this.postArr.findIndex(t=>t.id===post.id);
  this.postArr[getindex]=post;
  let res={
    msg:'The post is Updated Successfully',
    data:post
  }
  return of(res)
}
}
