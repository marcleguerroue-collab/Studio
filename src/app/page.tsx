
"use client";

import { useState, useEffect, useMemo, useCallback, useRef } from 'react';
import { Search, Trophy, User, ClipboardList, FileUp, Medal, Trash2, Lock, LogOut, CheckCircle2, Menu } from 'lucide-react';
import { Input } from "@/components/ui/input";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from "@/dialog-ui-custom";
import { AlertDialog, AlertDialogAction, AlertDialogCancel, AlertDialogContent, AlertDialogDescription, AlertDialogFooter, AlertDialogHeader, AlertDialogTitle, AlertDialogTrigger } from "@/components/ui/alert-dialog";
import { Textarea } from "@/components/ui/textarea";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Sheet, SheetContent, SheetHeader, SheetTitle, SheetTrigger } from "@/components/ui/sheet";
import { Runner, RaceResult, IndexData } from '@/lib/types';
import { parseRunnersCsv, parseResultsCsv, parseIndicesCsv } from '@/lib/csv-utils';
import { useToast } from '@/hooks/use-toast';
import { Toaster } from '@/components/ui/toaster';
import * as DialogPrimitive from "@radix-ui/react-dialog";
import { X } from "lucide-react";
import { cn } from "@/lib/utils";

// Composant de dialogue simplifié pour éviter les problèmes de focus/sélection
const LoginDialog = ({ 
  isOpen, 
  onOpenChange, 
  onLogin 
}: { 
  isOpen: boolean, 
  onOpenChange: (open: boolean) => void,
  onLogin: () => void 
}) => {
  const [password, setPassword] = useState("");

  const handleSubmit = () => {
    if (password === "Sulniac56!") {
      onLogin();
      onOpenChange(false);
      setPassword("");
    } else {
      alert("Mot de passe incorrect");
    }
  };

  return (
    <DialogPrimitive.Root open={isOpen} onOpenChange={onOpenChange}>
      <DialogPrimitive.Portal>
        <DialogPrimitive.Overlay className="fixed inset-0 z-50 bg-black/80 animate-in fade-in" />
        <DialogPrimitive.Content className="fixed left-[50%] top-[50%] z-50 grid w-full max-w-[90vw] sm:max-w-xs translate-x-[-50%] translate-y-[-50%] gap-4 border bg-background p-6 shadow-lg sm:rounded-lg animate-in zoom-in-95 duration-200">
          <div className="flex flex-col space-y-1.5 text-center sm:text-left">
            <h2 className="text-lg font-semibold">Connexion Admin</h2>
          </div>
          <div className="space-y-4 py-2">
            <input 
              type="password" 
              placeholder="Mot de passe" 
              value={password} 
              onChange={(e) => setPassword(e.target.value)} 
              onKeyDown={(e) => e.key === 'Enter' && handleSubmit()}
              className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background file:border-0 file:bg-transparent file:text-sm file:font-medium placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50"
            />
            <Button onClick={handleSubmit} className="w-full">Se connecter</Button>
          </div>
          <DialogPrimitive.Close className="absolute right-4 top-4 rounded-sm opacity-70 transition-opacity hover:opacity-100 focus:outline-none focus:ring-2 focus:ring-ring focus:ring-offset-2">
            <X className="h-4 w-4" />
            <span className="sr-only">Fermer</span>
          </DialogPrimitive.Close>
        </DialogPrimitive.Content>
      </DialogPrimitive.Portal>
    </DialogPrimitive.Root>
  );
};

// Composant stable pour le Top 5
const TopFiveTable = ({ data }: { data: any[] }) => (
  <Table className="text-xs sm:text-sm">
    <TableHeader>
      <TableRow>
        <TableHead className="w-10">#</TableHead>
        <TableHead>Coureur</TableHead>
        <TableHead className="text-right">Indice</TableHead>
      </TableRow>
    </TableHeader>
    <TableBody>
      {data.length > 0 ? (
        data.map((item, index) => (
          <TableRow key={item.id} className={index === 0 ? 'bg-accent/5' : ''}>
            <TableCell className="font-bold py-2">
              {index === 0 ? "🥇" : index === 1 ? "🥈" : index === 2 ? "🥉" : `${index + 1}.`}
            </TableCell>
            <TableCell className="py-2">
              <div className="font-medium">{item.prenom} {item.nom}</div>
              <div className="text-[10px] text-muted-foreground">#{item.num_dossard}</div>
            </TableCell>
            <TableCell className="text-right font-black text-primary py-2">{item.indice}</TableCell>
          </TableRow>
        ))
      ) : (
        <TableRow>
          <TableCell colSpan={3} className="text-center py-4 text-muted-foreground">
            Aucune donnée.
          </TableCell>
        </TableRow>
      )}
    </TableBody>
  </Table>
);

export default function RaceResultFinder() {
  const { toast } = useToast();
  const [runners, setRunners] = useState<Runner[]>([]);
  const [results, setResults] = useState<RaceResult[]>([]);
  const [indices, setIndices] = useState<IndexData[]>([]);
  const [searchBib, setSearchBib] = useState("");
  const [isDataLoaded, setIsDataLoaded] = useState(false);

  // Admin states
  const [isAdmin, setIsAdmin] = useState(false);
  const [isLoginDialogOpen, setIsLoginDialogOpen] = useState(false);
  const [isImportDialogOpen, setIsImportDialogOpen] = useState(false);
  const [isTop5DialogOpen, setIsTop5DialogOpen] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  
  // Temporary state for CSV import
  const [runnersInput, setRunnersInput] = useState("");
  const [resultsInput, setResultsInput] = useState("");
  const [indicesInput, setIndicesInput] = useState("");

  // Load data and admin session on mount
  useEffect(() => {
    const savedRunners = localStorage.getItem('race_runners');
    const savedResults = localStorage.getItem('race_results');
    const savedIndices = localStorage.getItem('race_indices');

    if (savedRunners || savedResults || savedIndices) {
      if (savedRunners) setRunners(JSON.parse(savedRunners));
      if (savedResults) setResults(JSON.parse(savedResults));
      if (savedIndices) setIndices(JSON.parse(savedIndices));
      setIsDataLoaded(true);
    }

    const adminSession = sessionStorage.getItem('admin_session');
    if (adminSession === 'true') {
      setIsAdmin(true);
    }
  }, []);

  // Save data to localStorage
  useEffect(() => {
    if (isDataLoaded) {
      localStorage.setItem('race_runners', JSON.stringify(runners));
      localStorage.setItem('race_results', JSON.stringify(results));
      localStorage.setItem('race_indices', JSON.stringify(indices));
    }
  }, [runners, results, indices, isDataLoaded]);

  const handleAdminLoginSuccess = () => {
    setIsAdmin(true);
    sessionStorage.setItem('admin_session', 'true');
    setIsMobileMenuOpen(false);
    toast({
      title: "Accès Administrateur",
      description: "Vous êtes maintenant connecté.",
    });
  };

  const handleLogout = () => {
    setIsAdmin(false);
    sessionStorage.removeItem('admin_session');
    setIsMobileMenuOpen(false);
    toast({
      description: "Vous avez été déconnecté.",
    });
  };

  const selectedRunner = useMemo(() => {
    if (!searchBib) return null;
    return runners.find(r => r.num_dossard === searchBib);
  }, [searchBib, runners]);

  const getTopFive = useCallback((gender: 'm' | 'f') => {
    return [...indices]
      .filter(item => item.sexe === gender)
      .sort((a, b) => parseFloat(b.indice) - parseFloat(a.indice))
      .slice(0, 5)
      .map(indexItem => {
        const runner = runners.find(r => r.id === indexItem.id);
        return {
          ...indexItem,
          num_dossard: runner?.num_dossard || "N/A"
        };
      });
  }, [indices, runners]);

  const topFiveM = useMemo(() => getTopFive('m'), [getTopFive]);
  const topFiveF = useMemo(() => getTopFive('f'), [getTopFive]);

  const displayResults = useMemo(() => {
    let list = [...results];

    if (selectedRunner) {
      list = list.filter(res => 
        res.nom.toLowerCase() === selectedRunner.nom.toLowerCase() && 
        res.prenom.toLowerCase() === selectedRunner.prenom.toLowerCase()
      );
    }

    // Tri par date de la plus récente à la plus ancienne (Format JJ/MM/AAAA)
    list.sort((a, b) => {
      const parseDate = (d: string) => {
        const parts = d.split('/');
        if (parts.length === 3) {
          const [day, month, year] = parts.map(Number);
          return new Date(year, month - 1, day).getTime();
        }
        return 0;
      };
      return parseDate(b.date) - parseDate(a.date);
    });

    return list.slice(0, 5);
  }, [results, selectedRunner]);

  const handleImport = () => {
    let imported = false;
    if (runnersInput) { setRunners(parseRunnersCsv(runnersInput)); imported = true; }
    if (resultsInput) { setResults(parseResultsCsv(resultsInput)); imported = true; }
    if (indicesInput) { setIndices(parseIndicesCsv(indicesInput)); imported = true; }
    
    if (imported) {
      setIsDataLoaded(true);
      setIsImportDialogOpen(false);
      setIsMobileMenuOpen(false);
      toast({
        title: "Importation réussie",
        description: "La base de données a été mise à jour.",
      });
    }
  };

  const handleDeleteAll = () => {
    setRunners([]);
    setResults([]);
    setIndices([]);
    setRunnersInput("");
    setResultsInput("");
    setIndicesInput("");
    setIsDataLoaded(false);
    setSearchBib("");
    localStorage.removeItem('race_runners');
    localStorage.removeItem('race_results');
    localStorage.removeItem('race_indices');
    setIsMobileMenuOpen(false);
    toast({
      variant: "destructive",
      title: "Données supprimées",
      description: "Toutes les données ont été effacées.",
    });
  };

  return (
    <div className="min-h-screen flex flex-col bg-slate-50 font-body">
      <Toaster />
      
      {/* DIALOG DE CONNEXION STABLE */}
      <LoginDialog 
        isOpen={isLoginDialogOpen} 
        onOpenChange={setIsLoginDialogOpen} 
        onLogin={handleAdminLoginSuccess} 
      />

      {/* DIALOG D'IMPORTATION */}
      <DialogPrimitive.Root open={isImportDialogOpen} onOpenChange={setIsImportDialogOpen}>
        <DialogPrimitive.Portal>
          <DialogPrimitive.Overlay className="fixed inset-0 z-50 bg-black/80 animate-in fade-in" />
          <DialogPrimitive.Content className="fixed left-[50%] top-[50%] z-50 grid w-full max-w-[95vw] sm:max-w-2xl translate-x-[-50%] translate-y-[-50%] gap-4 border bg-background p-6 shadow-lg sm:rounded-lg max-h-[90vh] overflow-y-auto animate-in zoom-in-95 duration-200">
            <div className="flex flex-col space-y-1.5 text-center sm:text-left">
              <h2 className="text-lg font-semibold">Mise à jour des fichiers</h2>
              <p className="text-sm text-muted-foreground">Collez le contenu CSV ci-dessous.</p>
            </div>
            <div className="grid gap-4 py-2">
              <div className="space-y-1">
                <label className="text-xs font-semibold">1. Coureurs</label>
                <Textarea placeholder="Nom, Prenom, Club, Dossard" value={runnersInput} onChange={e => setRunnersInput(e.target.value)} className="h-20 font-mono text-[10px]" />
              </div>
              <div className="space-y-1">
                <label className="text-xs font-semibold">2. Résultats</label>
                <Textarea placeholder="Nom, Prenom, Temps, Course, Date" value={resultsInput} onChange={e => setResultsInput(e.target.value)} className="h-20 font-mono text-[10px]" />
              </div>
              <div className="space-y-1">
                <label className="text-xs font-semibold">3. Indices</label>
                <Textarea placeholder="Nom, Prenom, Indice, Sexe" value={indicesInput} onChange={e => setIndicesInput(e.target.value)} className="h-20 font-mono text-[10px]" />
              </div>
              <Button onClick={handleImport} className="w-full gap-2 font-bold">
                <CheckCircle2 className="h-4 w-4" />
                Confirmer l'importation
              </Button>
            </div>
            <DialogPrimitive.Close className="absolute right-4 top-4 rounded-sm opacity-70 transition-opacity hover:opacity-100 focus:outline-none focus:ring-2 focus:ring-ring focus:ring-offset-2">
              <X className="h-4 w-4" />
              <span className="sr-only">Fermer</span>
            </DialogPrimitive.Close>
          </DialogPrimitive.Content>
        </DialogPrimitive.Portal>
      </DialogPrimitive.Root>

      {/* DIALOG TOP 5 */}
      <DialogPrimitive.Root open={isTop5DialogOpen} onOpenChange={setIsTop5DialogOpen}>
        <DialogPrimitive.Portal>
          <DialogPrimitive.Overlay className="fixed inset-0 z-50 bg-black/80 animate-in fade-in" />
          <DialogPrimitive.Content className="fixed left-[50%] top-[50%] z-50 grid w-full max-w-[95vw] sm:max-w-md translate-x-[-50%] translate-y-[-50%] gap-4 border bg-background p-6 shadow-lg sm:rounded-lg animate-in zoom-in-95 duration-200">
            <div className="flex flex-col space-y-1.5 text-center sm:text-left">
              <h2 className="text-lg font-semibold flex items-center gap-2">
                <Trophy className="h-5 w-5 text-accent" />
                Top 5 Meilleurs Indices
              </h2>
            </div>
            <Tabs defaultValue="men" className="mt-4">
              <TabsList className="grid w-full grid-cols-2">
                <TabsTrigger value="men">Masculin</TabsTrigger>
                <TabsTrigger value="women">Féminin</TabsTrigger>
              </TabsList>
              <TabsContent value="men">
                <TopFiveTable data={topFiveM} />
              </TabsContent>
              <TabsContent value="women">
                <TopFiveTable data={topFiveF} />
              </TabsContent>
            </Tabs>
            <DialogPrimitive.Close className="absolute right-4 top-4 rounded-sm opacity-70 transition-opacity hover:opacity-100 focus:outline-none focus:ring-2 focus:ring-ring focus:ring-offset-2">
              <X className="h-4 w-4" />
              <span className="sr-only">Fermer</span>
            </DialogPrimitive.Close>
          </DialogPrimitive.Content>
        </DialogPrimitive.Portal>
      </DialogPrimitive.Root>
      
      {/* Header */}
      <header className="bg-[#3f51b5] text-white py-3 px-4 shadow-md sticky top-0 z-50">
        <div className="max-w-6xl mx-auto flex flex-col gap-3">
          <div className="flex justify-between items-center">
            <div className="flex items-center gap-2">
              <div className="bg-white rounded-full p-1">
                <Trophy className="h-5 w-5 text-[#3f51b5]" />
              </div>
              <h1 className="text-lg font-bold tracking-tight">RaceResult Finder</h1>
            </div>

            {/* Desktop Navigation */}
            <div className="hidden md:flex items-center gap-2">
              <Button variant="ghost" onClick={() => setIsTop5DialogOpen(true)} className="text-white hover:bg-white/10 gap-2">
                <Medal className="h-4 w-4" />
                Top 5 Indices
              </Button>

              {isAdmin ? (
                <>
                  <Button variant="ghost" onClick={() => setIsImportDialogOpen(true)} className="text-white hover:bg-white/10 gap-2">
                    <FileUp className="h-4 w-4" />
                    Importer
                  </Button>
                  <AlertDialog>
                    <AlertDialogTrigger asChild>
                      <Button variant="ghost" className="text-white hover:bg-white/10 gap-2 text-destructive hover:text-destructive">
                        <Trash2 className="h-4 w-4" />
                        Supprimer Tout
                      </Button>
                    </AlertDialogTrigger>
                    <AlertDialogContent className="max-w-[90vw] rounded-lg">
                      <AlertDialogHeader>
                        <AlertDialogTitle>Suppression totale</AlertDialogTitle>
                        <AlertDialogDescription>Action irréversible. Voulez-vous continuer ?</AlertDialogDescription>
                      </AlertDialogHeader>
                      <AlertDialogFooter>
                        <AlertDialogCancel>Annuler</AlertDialogCancel>
                        <AlertDialogAction onClick={handleDeleteAll} className="bg-destructive text-white hover:bg-destructive/90">Confirmer</AlertDialogAction>
                      </AlertDialogFooter>
                    </AlertDialogContent>
                  </AlertDialog>
                  <Button variant="ghost" onClick={handleLogout} className="text-white hover:bg-white/10 gap-2">
                    <LogOut className="h-4 w-4" />
                    Déconnexion
                  </Button>
                </>
              ) : (
                <Button variant="ghost" onClick={() => setIsLoginDialogOpen(true)} className="text-white hover:bg-white/10 gap-2">
                  <Lock className="h-4 w-4" />
                  Admin
                </Button>
              )}
            </div>

            {/* Mobile Navigation */}
            <div className="md:hidden">
              <Sheet open={isMobileMenuOpen} onOpenChange={setIsMobileMenuOpen}>
                <SheetTrigger asChild>
                  <Button variant="ghost" size="icon" className="text-white hover:bg-white/10">
                    <Menu className="h-6 w-6" />
                  </Button>
                </SheetTrigger>
                <SheetContent side="right" className="w-[280px]">
                  <SheetHeader className="mb-6">
                    <SheetTitle className="text-left flex items-center gap-2">
                      <ClipboardList className="h-5 w-5 text-primary" />
                      Menu Principal
                    </SheetTitle>
                  </SheetHeader>
                  <div className="flex flex-col gap-3">
                    <Button variant="outline" onClick={() => { setIsTop5DialogOpen(true); setIsMobileMenuOpen(false); }} className="justify-start gap-2">
                      <Medal className="h-4 w-4" />
                      Top 5 Indices
                    </Button>
                    {isAdmin ? (
                      <>
                        <Button variant="outline" onClick={() => { setIsImportDialogOpen(true); setIsMobileMenuOpen(false); }} className="justify-start gap-2">
                          <FileUp className="h-4 w-4" />
                          Importer
                        </Button>
                        <AlertDialog>
                          <AlertDialogTrigger asChild>
                            <Button variant="outline" className="justify-start gap-2 text-destructive">
                              <Trash2 className="h-4 w-4" />
                              Supprimer Tout
                            </Button>
                          </AlertDialogTrigger>
                          <AlertDialogContent className="max-w-[90vw] rounded-lg">
                            <AlertDialogHeader>
                              <AlertDialogTitle>Suppression totale</AlertDialogTitle>
                              <AlertDialogDescription>Action irréversible.</AlertDialogDescription>
                            </AlertDialogHeader>
                            <AlertDialogFooter>
                              <AlertDialogCancel>Annuler</AlertDialogCancel>
                              <AlertDialogAction onClick={handleDeleteAll}>Confirmer</AlertDialogAction>
                            </AlertDialogFooter>
                          </AlertDialogContent>
                        </AlertDialog>
                        <Button variant="outline" onClick={handleLogout} className="justify-start gap-2">
                          <LogOut className="h-4 w-4" />
                          Déconnexion
                        </Button>
                      </>
                    ) : (
                      <Button variant="outline" onClick={() => { setIsLoginDialogOpen(true); setIsMobileMenuOpen(false); }} className="justify-start gap-2">
                        <Lock className="h-4 w-4" />
                        Admin
                      </Button>
                    )}
                  </div>
                </SheetContent>
              </Sheet>
            </div>
          </div>
          
          <div className="relative w-full">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-400" />
            <Input 
              type="number"
              inputMode="numeric"
              placeholder="Rechercher par numéro de dossard..." 
              className="pl-10 h-10 bg-white text-slate-900 border-none rounded-md w-full shadow-inner focus-visible:ring-accent"
              value={searchBib}
              onChange={(e) => setSearchBib(e.target.value)}
            />
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="flex-1 max-w-5xl mx-auto w-full p-4 sm:p-6 space-y-4 sm:space-y-6">
        {!isDataLoaded || (runners.length === 0 && results.length === 0 && indices.length === 0) ? (
          <div className="h-[60vh] flex items-center justify-center">
             <div className="text-center space-y-4 px-4">
               <FileUp className="h-12 w-12 mx-auto text-slate-300" />
               <p className="text-slate-500 max-w-xs mx-auto">La base de données est vide. Connectez-vous en Admin pour importer vos fichiers CSV.</p>
             </div>
          </div>
        ) : (
          <div className="space-y-4 sm:space-y-6 animate-in fade-in slide-in-from-bottom-2 duration-300">
            {/* Profile */}
            <Card className="shadow-sm border-none bg-white">
              <CardHeader className="pb-2 border-l-4 border-l-[#3f51b5] py-3 sm:py-4 px-4">
                <div className="flex items-center gap-2">
                  <User className="h-4 w-4 text-[#3f51b5]" />
                  <CardTitle className="text-xs font-semibold text-slate-900 uppercase tracking-tight">Profil Coureur</CardTitle>
                </div>
              </CardHeader>
              <CardContent className="px-4 pt-2 pb-6 sm:pb-12">
                {selectedRunner ? (
                  <div className="space-y-4 sm:space-y-6">
                    <div className="flex justify-between items-center gap-4">
                      <div className="min-w-0">
                        <p className="text-xl sm:text-3xl font-bold text-slate-900 truncate">
                          {selectedRunner.prenom} {selectedRunner.nom}
                        </p>
                        <div className="flex flex-wrap items-center gap-x-3 gap-y-1 mt-1">
                          <p className="text-[10px] text-slate-400 uppercase tracking-widest font-semibold">
                            Dossard #{selectedRunner.num_dossard}
                          </p>
                          {selectedRunner.club && (
                            <p className="text-[10px] text-primary uppercase tracking-widest font-black">
                              {selectedRunner.club}
                            </p>
                          )}
                        </div>
                      </div>
                      <div className="bg-[#3f51b5] h-12 w-12 sm:h-16 sm:w-16 rounded-full flex-shrink-0 flex items-center justify-center shadow-lg">
                         <span className="text-white font-bold text-lg sm:text-2xl">{selectedRunner.num_dossard}</span>
                      </div>
                    </div>
                    
                    {indices.find(ind => ind.id === selectedRunner.id) && (
                      <div className="bg-[#3f51b5]/5 p-4 sm:p-6 rounded-lg border border-[#3f51b5]/10 w-full sm:max-w-xs">
                        <p className="text-[10px] text-[#3f51b5]/60 uppercase font-bold tracking-widest text-center sm:text-left">Indice Performance</p>
                        <p className="text-4xl sm:text-5xl font-bold text-[#3f51b5] mt-1 text-center sm:text-left">
                          {indices.find(ind => ind.id === selectedRunner.id)?.indice}
                        </p>
                      </div>
                    )}
                  </div>
                ) : (
                  <div className="text-center py-8 sm:py-16">
                    <Search className="h-10 w-10 mx-auto text-slate-200 mb-3" />
                    <p className="text-slate-400 text-sm italic">Entrez un numéro de dossard en haut</p>
                  </div>
                )}
              </CardContent>
            </Card>

            {/* Results */}
            <Card className="shadow-sm border-none bg-white overflow-hidden">
              <CardHeader className="py-4 px-4 border-b border-slate-100">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                  <CardTitle className="text-base font-bold text-slate-900 flex flex-wrap items-center gap-2">
                    5 Derniers Résultats
                    {selectedRunner && (
                      <Badge className="bg-[#3f51b5] text-white hover:bg-[#3f51b5]/90 border-none px-2 py-0">
                        {selectedRunner.prenom}
                      </Badge>
                    )}
                  </CardTitle>
                </div>
              </CardHeader>
              <CardContent className="p-0">
                <div className="overflow-x-auto scrollbar-hide">
                  <Table className="min-w-[300px] sm:min-w-full">
                    <TableHeader className="bg-slate-50/50">
                      <TableRow>
                        <TableHead className="px-4 h-10 text-[10px] font-bold text-slate-400 uppercase tracking-wider w-[100px] sm:w-[150px]">Course</TableHead>
                        <TableHead className="px-4 h-10 text-[10px] font-bold text-slate-400 uppercase tracking-wider">Date</TableHead>
                        <TableHead className="px-4 h-10 text-[10px] font-bold text-slate-400 uppercase tracking-wider">Temps</TableHead>
                      </TableRow>
                    </TableHeader>
                    <TableBody>
                      {displayResults.length > 0 ? (
                        displayResults.map((res) => {
                          return (
                            <TableRow 
                              key={res.id} 
                              className="border-b border-slate-50 hover:bg-slate-50/80 transition-colors"
                            >
                              <TableCell className="px-4 py-3">
                                <div className="text-xs font-semibold text-slate-700 truncate">{res.nom_de_course}</div>
                              </TableCell>
                              <TableCell className="px-4 py-3 text-sm text-slate-500 font-mono font-medium">
                                {res.date.replaceAll('-', '/')}
                              </TableCell>
                              <TableCell className="px-4 py-3 font-mono font-black text-sm text-[#3f51b5]">
                                {res.temps}
                              </TableCell>
                            </TableRow>
                          );
                        })
                      ) : (
                        <TableRow>
                          <TableCell colSpan={3} className="text-center py-12 text-slate-400 text-xs">
                            Aucun résultat disponible.
                          </TableCell>
                        </TableRow>
                      )}
                    </TableBody>
                  </Table>
                </div>
              </CardContent>
            </Card>
          </div>
        )}
      </main>

      <footer className="py-6 px-4 text-center">
         <p className="text-[9px] sm:text-[11px] text-slate-400 font-medium tracking-widest uppercase">
           RaceResult Finder &bull; Outil Speaker &copy; 2024
         </p>
      </footer>
    </div>
  );
}
