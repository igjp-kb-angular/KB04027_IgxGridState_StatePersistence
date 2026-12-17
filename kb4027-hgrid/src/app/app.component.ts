import { Component, OnInit, ViewChild } from '@angular/core';

import { IgxGridStateDirective, IgxHierarchicalGridComponent } from "igniteui-angular";

import { SINGERS } from "./data";

@Component({
  selector: 'app-root',
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.scss']
})
export class AppComponent implements OnInit {
  title = 'kb4027-hgrid';

  @ViewChild(IgxGridStateDirective, { static: true }) public state: IgxGridStateDirective;
  
  public localData: any[];
  public serialize = true;
  public gridId = "hGrid1";
  public stateKey = this.gridId + "-state";

  constructor() {}

  ngOnInit(): void {
    this.localData = SINGERS;
  }

  public saveButtonClicked(){
    this.saveGridState();
  }

  public restoreButtonClicked(){
    this.restoreGridState();
  }

  public saveGridState() {
    const state = this.state.getState(this.serialize);
    if (typeof state === "string") {
      window.localStorage.setItem(this.stateKey, state);
    } else {
      window.localStorage.setItem(this.stateKey, JSON.stringify(state));
    }
  }

  public restoreGridState() {
    const state = window.localStorage.getItem(this.stateKey);
    if (state) {
      this.state.setState(state);
    }
  }

}
