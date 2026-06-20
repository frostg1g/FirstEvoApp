import {Component, OnInit} from "@angular/core";
import {ActivatedRoute} from "@angular/router";

@Component({
  selector: 'item-details-root',
  standalone: true,
  templateUrl: './item-details.component.html',
})
export class ItemDetailsComponent implements OnInit {
  constructor(private activatedRoute: ActivatedRoute) { }
  ngOnInit() {
    console.log("id : " + this.activatedRoute.parent?.snapshot.paramMap.get('id'));
  }
}
